const { validationResult } = require('express-validator');
const Product = require('../models/Product');

/**
 * @desc  Get all products — supports ?category= &search= &page= &limit= &sort= &minPrice= &maxPrice= &rating=
 * @route GET /api/products
 * @access Public
 */
const getProducts = async (req, res, next) => {
  try {
    const {
      category, search, page = 1, limit = 12,
      sort = 'createdAt', minPrice, maxPrice, rating, featured,
    } = req.query;

    const query = {};

    // Category filter
    if (category && category !== 'all') query.category = category;

    // Search by name (case-insensitive)
    if (search) query.name = { $regex: search, $options: 'i' };

    // Price range
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Minimum rating
    if (rating) query.rating = { $gte: Number(rating) };

    // Featured flag
    if (featured === 'true') query.isFeatured = true;

    // Sort options
    const sortMap = {
      'price_asc':   { price: 1 },
      'price_desc':  { price: -1 },
      'rating':      { rating: -1 },
      'newest':      { createdAt: -1 },
      'createdAt':   { createdAt: -1 },
    };
    const sortObj = sortMap[sort] || { createdAt: -1 };

    const pageNum  = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip     = (pageNum - 1) * limitNum;

    const [products, total] = await Promise.all([
      Product.find(query).sort(sortObj).skip(skip).limit(limitNum).lean(),
      Product.countDocuments(query),
    ]);

    res.json({
      success: true,
      data:        products,
      total,
      page:        pageNum,
      pages:       Math.ceil(total / limitNum),
      hasNext:     pageNum < Math.ceil(total / limitNum),
      hasPrev:     pageNum > 1,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc  Get single product by ID
 * @route GET /api/products/:id
 * @access Public
 */
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).populate('reviews.user', 'name avatar');
    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }
    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc  Create new product (admin only)
 * @route POST /api/products
 * @access Private/Admin
 */
const createProduct = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: errors.array()[0].msg });
    }

    // If image uploaded via multer, build URL
    const imgUrl = req.file
      ? `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`
      : req.body.img;

    const product = await Product.create({ ...req.body, img: imgUrl });
    res.status(201).json({ success: true, message: 'Product created', data: product });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc  Update product (admin only)
 * @route PUT /api/products/:id
 * @access Private/Admin
 */
const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    // If new image uploaded
    if (req.file) {
      req.body.img = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    }

    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    });
    res.json({ success: true, message: 'Product updated', data: updated });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc  Delete product (admin only)
 * @route DELETE /api/products/:id
 * @access Private/Admin
 */
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }
    res.json({ success: true, message: 'Product deleted' });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc  Add a review to a product
 * @route POST /api/products/:id/reviews
 * @access Private
 */
const addReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    // Check if user already reviewed
    const alreadyReviewed = product.reviews.find(
      r => r.user.toString() === req.user._id.toString()
    );
    if (alreadyReviewed) {
      res.status(400);
      throw new Error('You have already reviewed this product');
    }

    product.reviews.push({
      user:    req.user._id,
      name:    req.user.name,
      rating:  Number(rating),
      comment,
    });

    product.updateRating();
    await product.save();

    res.status(201).json({ success: true, message: 'Review added', data: product });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts, getProductById,
  createProduct, updateProduct, deleteProduct,
  addReview,
};
