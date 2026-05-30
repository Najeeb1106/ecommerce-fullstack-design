import React, { useState, useEffect } from 'react';
import { productAPI } from '../../api/api';
import { Link } from 'react-router-dom';

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Search/Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Form Modal/Drawer State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editProductId, setEditProductId] = useState(null);

  // Form Fields
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('electronics');
  const [description, setDescription] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [imageType, setImageType] = useState('url'); // 'url' | 'file'
  const [imageUrl, setImageUrl] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [submitLoading, setSubmitLoading] = useState(false);

  const categories = [
    'electronics', 'mobiles', 'laptops', 'cameras', 'watches', 
    'home', 'clothing', 'shoes', 'gaming', 'books'
  ];

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await productAPI.getAll({ limit: 100 });
      if (res.data?.success) {
        setProducts(res.data.data);
      }
    } catch (err) {
      setErrorMsg('Failed to load store catalog');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openCreateModal = () => {
    setIsEditing(false);
    setEditProductId(null);
    setName('');
    setPrice('');
    setStock('');
    setBrand('');
    setCategory('electronics');
    setDescription('');
    setIsFeatured(false);
    setImageType('url');
    setImageUrl('');
    setImageFile(null);
    setErrorMsg('');
    setSuccessMsg('');
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setIsEditing(true);
    setEditProductId(product._id);
    setName(product.name || '');
    setPrice(product.price !== undefined && product.price !== null ? product.price : '');
    setStock(product.stock !== undefined && product.stock !== null ? product.stock : '');
    setBrand(product.brand || '');
    setCategory(product.category || 'electronics');
    setDescription(product.description || '');
    setIsFeatured(product.isFeatured || false);
    setImageType('url');
    setImageUrl(product.img || '');
    setImageFile(null);
    setErrorMsg('');
    setSuccessMsg('');
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to remove this product from catalog?')) return;
    try {
      const res = await productAPI.delete(id);
      if (res.data?.success) {
        setSuccessMsg('Product deleted successfully');
        fetchProducts();
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to delete product');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!name || !price || !stock || !category) {
      setErrorMsg('Please fill in name, price, stock, and category');
      return;
    }

    if (imageType === 'url' && !imageUrl) {
      setErrorMsg('Please provide a product image URL');
      return;
    }

    if (imageType === 'file' && !imageFile && !isEditing) {
      setErrorMsg('Please select an image file to upload');
      return;
    }

    setSubmitLoading(true);

    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('price', Number(price));
      formData.append('stock', Number(stock));
      formData.append('brand', brand);
      formData.append('category', category.toLowerCase());
      formData.append('description', description);
      formData.append('isFeatured', isFeatured);

      if (imageType === 'url') {
        formData.append('img', imageUrl);
      } else if (imageFile) {
        formData.append('image', imageFile); // Sent as 'image' for multer upload.single('image') on backend
      }

      let res;
      if (isEditing) {
        res = await productAPI.update(editProductId, formData);
      } else {
        res = await productAPI.create(formData);
      }

      if (res.data?.success) {
        setSuccessMsg(isEditing ? 'Product updated successfully' : 'Product created successfully');
        setIsModalOpen(false);
        fetchProducts();
      } else {
        setErrorMsg(res.data?.message || 'Operation failed');
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to submit form. Check types.');
    } finally {
      setSubmitLoading(false);
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (p.brand && p.brand.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-[1280px] mx-auto px-5 py-10">
      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-extrabold font-syne text-gray-800">📦 Catalog Manager</h1>
          <p className="text-gray-500 mt-1">Add, update, or remove items in the global ecommerce product inventory</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={openCreateModal}
            className="bg-blue hover:bg-blue-dark text-white font-bold px-5 py-2.5 rounded-lg text-sm shadow-md transition-colors cursor-pointer"
          >
            ➕ Add New Product
          </button>
          <Link
            to="/admin"
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold px-5 py-2.5 rounded-lg text-sm transition-colors"
          >
            ← Admin Dashboard
          </Link>
        </div>
      </div>

      {successMsg && (
        <div className="bg-green/10 border-l-4 border-green text-green px-4 py-3 rounded text-sm mb-6 flex items-center gap-3">
          <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span>{successMsg}</span>
        </div>
      )}

      {/* FILTER BAR */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex gap-4 flex-wrap items-center mb-8">
        <div className="flex-1 min-w-[260px]">
          <input
            type="text"
            placeholder="Search by product name or brand..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue/30 focus:border-blue"
          />
        </div>
        <div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue/30 focus:border-blue bg-white cursor-pointer"
          >
            <option value="all">All Categories</option>
            {categories.map(c => (
              <option key={c} value={c} className="capitalize">{c}</option>
            ))}
          </select>
        </div>
        <div className="text-xs text-gray-400 font-semibold ml-auto">
          Showing {filteredProducts.length} of {products.length} products
        </div>
      </div>

      {/* TABLE */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-10 h-10 border-4 border-blue border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-20 text-gray-400 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="text-4xl mb-3">📦</div>
          <p className="text-sm font-semibold">No products found matching filters.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-semibold text-gray-600">
              <thead>
                <tr className="text-gray-400 border-b border-gray-150 pb-2 bg-gray-50/50">
                  <th className="py-4.5 px-6">Product Image</th>
                  <th className="py-4.5 px-6">Name</th>
                  <th className="py-4.5 px-6">Category</th>
                  <th className="py-4.5 px-6">Brand</th>
                  <th className="py-4.5 px-6">Price</th>
                  <th className="py-4.5 px-6">Stock Status</th>
                  <th className="py-4.5 px-6 text-right">Catalog controls</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                {filteredProducts.map(p => (
                  <tr key={p._id} className="hover:bg-gray-50/30">
                    <td className="py-4.5 px-6">
                      <img 
                        src={p.img} 
                        alt={p.name} 
                        className="w-12 h-12 object-contain bg-white border border-gray-100 rounded p-1"
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80'; }}
                      />
                    </td>
                    <td className="py-4.5 px-6 max-w-[280px]">
                      <div className="font-bold text-gray-800 truncate" title={p.name}>{p.name}</div>
                      <div className="text-[10px] text-gray-400 font-mono mt-0.5">{p._id}</div>
                      {p.isFeatured && (
                        <span className="inline-block mt-1 bg-teal/10 text-teal text-[9px] font-extrabold px-1.5 py-0.5 rounded">
                          ★ Featured
                        </span>
                      )}
                    </td>
                    <td className="py-4.5 px-6 capitalize">
                      <span className="bg-gray-100 text-gray-500 font-bold px-2 py-0.5 rounded text-[10px] border border-gray-200/50">
                        {p.category}
                      </span>
                    </td>
                    <td className="py-4.5 px-6 text-gray-500">{p.brand || '—'}</td>
                    <td className="py-4.5 px-6 text-blue font-extrabold text-sm">${p.price.toFixed(2)}</td>
                    <td className="py-4.5 px-6">
                      {p.stock === 0 ? (
                        <span className="text-red bg-red-50 border border-red/10 px-2 py-0.5 rounded font-bold">Out of stock</span>
                      ) : p.stock <= 5 ? (
                        <span className="text-orange bg-orange/10 px-2 py-0.5 rounded font-bold">Low stock ({p.stock})</span>
                      ) : (
                        <span className="text-green bg-green/10 px-2 py-0.5 rounded font-bold">In stock ({p.stock})</span>
                      )}
                    </td>
                    <td className="py-4.5 px-6 text-right">
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => openEditModal(p)}
                          className="bg-transparent border-none text-blue hover:underline cursor-pointer font-bold text-xs"
                        >
                          Edit
                        </button>
                        <span className="text-gray-300">|</span>
                        <button
                          onClick={() => handleDelete(p._id)}
                          className="bg-transparent border-none text-red hover:underline cursor-pointer font-bold text-xs"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CREATE & EDIT FORM MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[300] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 p-6 sm:p-8 animate-scaleUp">
            <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-6">
              <h3 className="text-xl font-bold font-syne text-gray-800">
                {isEditing ? '🛠 Edit Product' : '➕ Create New Product'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="bg-transparent border-none text-gray-400 hover:text-gray-600 text-xl cursor-pointer"
              >
                ✕
              </button>
            </div>

            {errorMsg && (
              <div className="bg-red-50 border-l-4 border-red text-red p-4 rounded text-sm mb-5 flex items-center gap-3">
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-gray-600 mb-1.5">Product Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Sony WH-1000XM4 Headset"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue/30 focus:border-blue"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-1.5">Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="e.g. 299.99"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue/30 focus:border-blue"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-1.5">Initial Stock Quantity *</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    placeholder="e.g. 50"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue/30 focus:border-blue"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-1.5">Brand</label>
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="e.g. Sony"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue/30 focus:border-blue"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-1.5">Inventory Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue/30 focus:border-blue bg-white cursor-pointer capitalize"
                  >
                    {categories.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-gray-600 mb-1.5">Description</label>
                  <textarea
                    rows="3"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide details about specs, dimensions, key features..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue/30 focus:border-blue"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-gray-600 mb-1.5">Product Image Method</label>
                  <div className="flex gap-4 mb-3">
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 cursor-pointer">
                      <input
                        type="radio"
                        name="imageType"
                        checked={imageType === 'url'}
                        onChange={() => setImageType('url')}
                        className="accent-blue"
                      />
                      External Image URL
                    </label>
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 cursor-pointer">
                      <input
                        type="radio"
                        name="imageType"
                        checked={imageType === 'file'}
                        onChange={() => setImageType('file')}
                        className="accent-blue"
                      />
                      Upload Local File
                    </label>
                  </div>

                  {imageType === 'url' ? (
                    <input
                      type="url"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="e.g. https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue/30 focus:border-blue"
                    />
                  ) : (
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setImageFile(e.target.files[0])}
                      className="w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-light file:text-blue hover:file:bg-blue-light/80 file:cursor-pointer"
                    />
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-gray-600">
                    <input
                      type="checkbox"
                      checked={isFeatured}
                      onChange={(e) => setIsFeatured(e.target.checked)}
                      className="accent-blue w-4 h-4"
                    />
                    Feature this product on homepage list
                  </label>
                </div>
              </div>

              <div className="flex gap-3 justify-end pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-lg border border-gray-200 text-gray-500 font-bold text-sm hover:bg-gray-55 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitLoading}
                  className="px-5 py-2.5 rounded-lg bg-blue text-white font-bold text-sm hover:bg-blue-dark transition-colors disabled:opacity-50 flex items-center gap-2 cursor-pointer shadow-md"
                >
                  {submitLoading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    'Submit catalog update'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageProducts;
