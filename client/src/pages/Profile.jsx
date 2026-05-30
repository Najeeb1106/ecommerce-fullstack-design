import React, { useState, useEffect } from 'react';
import { orderAPI, productAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { user, updateProfile, logout } = useAuth();
  const { wishlist, toggleWishlist } = useWishlist();

  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'settings' | 'wishlist'
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  
  // Settings Form State
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [updateLoading, setUpdateLoading] = useState(false);

  // Wishlist products details state
  const [wishlistProducts, setWishlistProducts] = useState([]);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  useEffect(() => {
    // Sync settings state with current user context
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  // Load orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setOrdersLoading(true);
        const res = await orderAPI.getMyOrders();
        if (res.data?.success) {
          setOrders(res.data.data);
        }
      } catch (err) {
        console.error("Failed to load orders:", err);
      } finally {
        setOrdersLoading(false);
      }
    };

    if (activeTab === 'orders') {
      fetchOrders();
    }
  }, [activeTab]);

  // Load wishlist items details
  useEffect(() => {
    const fetchWishlistProducts = async () => {
      if (wishlist.size === 0) {
        setWishlistProducts([]);
        return;
      }
      try {
        setWishlistLoading(true);
        // Load products and filter by what is in the wishlist
        const res = await productAPI.getAll({ limit: 100 });
        if (res.data?.success) {
          const allProds = res.data.data;
          const filtered = allProds.filter(p => wishlist.has(p._id.toString()));
          setWishlistProducts(filtered);
        }
      } catch (err) {
        console.error("Failed to load wishlist details:", err);
      } finally {
        setWishlistLoading(false);
      }
    };

    if (activeTab === 'wishlist') {
      fetchWishlistProducts();
    }
  }, [activeTab, wishlist]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!name || !email) {
      setErrorMsg('Name and email are required');
      return;
    }

    if (password && password.length < 6) {
      setErrorMsg('New password must be at least 6 characters long');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match');
      return;
    }

    setUpdateLoading(true);
    try {
      const data = { name, email };
      if (password) data.password = password;

      const res = await updateProfile(data);
      if (res.success) {
        setSuccessMsg('Profile updated successfully!');
        setPassword('');
        setConfirmPassword('');
      } else {
        setErrorMsg(res.message);
      }
    } catch (err) {
      setErrorMsg('Failed to update profile. Please try again.');
    } finally {
      setUpdateLoading(false);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'processing': return 'bg-blue-light text-blue';
      case 'shipped': return 'bg-teal-100 text-teal-800';
      case 'delivered': return 'bg-green-100 text-green';
      case 'cancelled': return 'bg-red-50 text-red';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-5 py-10">
      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold font-syne text-gray-800">My Account</h1>
          <p className="text-gray-500 mt-1">Manage your orders, profile settings, and wishlist</p>
        </div>
        <button 
          onClick={logout}
          className="bg-red hover:bg-red/90 text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-md cursor-pointer transition-colors"
        >
          Sign Out
        </button>
      </div>

      <div className="grid grid-cols-[280px_1fr] gap-8 max-md:grid-cols-1">
        {/* SIDE BAR */}
        <aside className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 h-fit">
          <div className="flex flex-col items-center text-center pb-6 mb-6 border-b border-gray-200">
            <div className="w-20 h-20 bg-blue-light rounded-full flex items-center justify-center text-blue text-2xl font-bold font-syne mb-3.5 shadow-inner">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
              ) : (
                user?.name ? user.name.slice(0, 2).toUpperCase() : 'U'
              )}
            </div>
            <h3 className="font-bold text-lg text-gray-800">{user?.name}</h3>
            <span className="text-xs font-semibold text-gray-400 capitalize bg-gray-50 px-2 py-0.5 rounded mt-1 border border-gray-100">
              {user?.role} Member
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold flex items-center gap-2.5 cursor-pointer transition-all ${activeTab === 'orders' ? 'bg-blue text-white' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              📦 My Orders
            </button>
            <button
              onClick={() => setActiveTab('wishlist')}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold flex items-center gap-2.5 cursor-pointer transition-all ${activeTab === 'wishlist' ? 'bg-blue text-white' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              ❤️ Wishlist
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold flex items-center gap-2.5 cursor-pointer transition-all ${activeTab === 'settings' ? 'bg-blue text-white' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              ⚙ Profile Settings
            </button>

            {user?.role === 'admin' && (
              <div className="mt-4 pt-4 border-t border-gray-100">
                <Link
                  to="/admin"
                  className="w-full text-left px-4 py-3 rounded-lg text-sm font-bold text-teal flex items-center gap-2.5 hover:bg-teal/5 transition-all"
                >
                  ⚡ Admin Panel
                </Link>
              </div>
            )}
          </div>
        </aside>

        {/* CONTENT AREA */}
        <main className="bg-white rounded-xl p-6 sm:p-8 shadow-sm border border-gray-100 min-h-[500px]">
          {/* ORDERS TAB */}
          {activeTab === 'orders' && (
            <div>
              <h2 className="text-xl font-bold font-syne text-gray-800 mb-6">Order History</h2>
              
              {ordersLoading ? (
                <div className="flex items-center justify-center py-20">
                  <div className="w-10 h-10 border-4 border-blue border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : orders.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                  <div className="text-5xl mb-4">📦</div>
                  <h3 className="font-bold text-gray-700 text-lg mb-1">No Orders Found</h3>
                  <p className="text-sm">You haven't placed any orders yet.</p>
                  <Link to="/products" className="inline-block mt-5 bg-blue text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-dark shadow-sm">
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <div className="space-y-6">
                  {orders.map(order => (
                    <div key={order._id} className="border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:border-gray-200 transition-all">
                      <div className="bg-gray-50 p-4 border-b border-gray-100 flex justify-between items-center flex-wrap gap-4 text-xs font-semibold text-gray-500">
                        <div>
                          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Order ID</div>
                          <span className="font-mono text-gray-700 select-all">{order._id}</span>
                        </div>
                        <div>
                          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Date Placed</div>
                          <span className="text-gray-700">{new Date(order.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                        </div>
                        <div>
                          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Total Amount</div>
                          <span className="text-blue font-bold text-sm">${order.total.toFixed(2)}</span>
                        </div>
                        <div>
                          <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold capitalize ${getStatusBadgeClass(order.status)}`}>
                            {order.status}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 divide-y divide-gray-100">
                        {order.items.map(item => (
                          <div key={item._id} className="flex gap-4 py-3 first:pt-0 last:pb-0 items-center">
                            <img 
                              src={item.img} 
                              alt={item.name} 
                              className="w-12 h-12 object-contain rounded border border-gray-100 p-1 flex-shrink-0" 
                              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80'; }}
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="text-[13px] font-bold text-gray-800 truncate">{item.name}</h4>
                              <p className="text-xs text-gray-400 mt-0.5">Quantity: {item.qty} × ${item.price.toFixed(2)}</p>
                            </div>
                            <Link 
                              to={`/product/${item.product}`} 
                              className="text-xs font-bold text-blue hover:underline whitespace-nowrap"
                            >
                              Buy Again
                            </Link>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* WISHLIST TAB */}
          {activeTab === 'wishlist' && (
            <div>
              <h2 className="text-xl font-bold font-syne text-gray-800 mb-6">Saved Items</h2>

              {wishlistLoading ? (
                <div className="flex items-center justify-center py-20">
                  <div className="w-10 h-10 border-4 border-blue border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : wishlistProducts.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                  <div className="text-5xl mb-4">❤️</div>
                  <h3 className="font-bold text-gray-700 text-lg mb-1">Your Wishlist is Empty</h3>
                  <p className="text-sm">Save items you love here to easily track them later.</p>
                  <Link to="/products" className="inline-block mt-5 bg-blue text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-dark shadow-sm">
                    Browse Products
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {wishlistProducts.map(product => (
                    <div key={product._id} className="border border-gray-100 rounded-xl p-4 flex flex-col justify-between hover:shadow-md hover:border-gray-200 transition-all bg-gray-50/50">
                      <div>
                        <div className="relative">
                          <img 
                            src={product.img} 
                            alt={product.name} 
                            className="w-full h-32 object-contain rounded-lg bg-white p-2 mb-3"
                            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80'; }}
                          />
                          <button 
                            onClick={() => toggleWishlist(product._id)}
                            className="absolute top-1.5 right-1.5 w-7 h-7 bg-white text-red border border-gray-100 rounded-full flex items-center justify-center shadow-sm cursor-pointer hover:scale-105 active:scale-95 transition-transform"
                          >
                            ♥
                          </button>
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">{product.brand}</span>
                        <h4 className="text-xs font-bold text-gray-800 truncate mt-1.5">{product.name}</h4>
                        <div className="flex gap-2 items-center mt-1">
                          <span className="text-sm font-bold text-blue">${product.price}</span>
                          {product.oldPrice && <span className="text-xs text-gray-400 line-through">${product.oldPrice}</span>}
                        </div>
                      </div>
                      <Link 
                        to={`/product/${product._id}`}
                        className="mt-4 w-full bg-blue text-white text-center rounded py-1.5 text-xs font-bold hover:bg-blue-dark transition-all"
                      >
                        View Details
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* SETTINGS TAB */}
          {activeTab === 'settings' && (
            <div>
              <h2 className="text-xl font-bold font-syne text-gray-800 mb-6">Profile Settings</h2>

              {errorMsg && (
                <div className="bg-red-50 border-l-4 border-red text-red p-4 rounded text-sm mb-5 flex items-center gap-3">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>{errorMsg}</span>
                </div>
              )}

              {successMsg && (
                <div className="bg-green/10 border-l-4 border-green text-green px-4 py-3 rounded text-sm mb-5 flex items-center gap-3">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{successMsg}</span>
                </div>
              )}

              <form onSubmit={handleUpdateProfile} className="space-y-6 max-w-xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1.5">Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue/50 focus:border-blue sm:text-sm transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue/50 focus:border-blue sm:text-sm transition-all"
                    />
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-6">
                  <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">Change Password</h3>
                  <p className="text-xs text-gray-400 mb-4">Leave fields blank if you don't want to change your password.</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-1.5">New Password</label>
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue/50 focus:border-blue sm:text-sm transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-1.5">Confirm New Password</label>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue/50 focus:border-blue sm:text-sm transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={updateLoading}
                    className="bg-blue hover:bg-blue-dark text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md cursor-pointer transition-colors disabled:opacity-50"
                  >
                    {updateLoading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      'Save Changes'
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Profile;
