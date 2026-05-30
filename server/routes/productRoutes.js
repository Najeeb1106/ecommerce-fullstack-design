const express = require('express');
const { body } = require('express-validator');
const {
  getProducts, getProductById,
  createProduct, updateProduct, deleteProduct,
  addReview,
} = require('../controllers/productController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

const productRules = [
  body('name').trim().notEmpty().withMessage('Product name is required'),
  body('price').isFloat({ min: 0 }).withMessage('Valid price required'),
  body('category').notEmpty().withMessage('Category is required'),
  body('stock').optional().isInt({ min: 0 }).withMessage('Stock must be 0 or more'),
];

// Public
router.get('/',    getProducts);
router.get('/:id', getProductById);

// Private — logged-in users
router.post('/:id/reviews', protect, addReview);

// Admin only
router.post('/',    protect, admin, upload.single('image'), productRules, createProduct);
router.put('/:id',  protect, admin, upload.single('image'), updateProduct);
router.delete('/:id', protect, admin, deleteProduct);

module.exports = router;
