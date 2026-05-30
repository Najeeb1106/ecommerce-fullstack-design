const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name:     { type: String, required: true },
  rating:   { type: Number, required: true, min: 1, max: 5 },
  comment:  { type: String, required: true },
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  name:        { type: String, required: true, trim: true, index: true },
  description: { type: String, default: '' },
  price:       { type: Number, required: true, min: 0 },
  oldPrice:    { type: Number, default: null },
  discount:    { type: Number, default: 0 },
  category:    { type: String, required: true, index: true, lowercase: true,
                  enum: ['electronics','mobiles','laptops','cameras','watches','home','clothing','shoes','gaming','books'] },
  brand:       { type: String, default: '' },
  img:         { type: String, required: true },
  images:      [{ type: String }],
  stock:       { type: Number, required: true, default: 10, min: 0 },
  rating:      { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 },
  reviews:     [reviewSchema],
  isFeatured:  { type: Boolean, default: false },
}, { timestamps: true });

// Recalculate rating after review save
productSchema.methods.updateRating = function () {
  if (this.reviews.length === 0) {
    this.rating = 0;
    this.ratingCount = 0;
  } else {
    this.ratingCount = this.reviews.length;
    this.rating = +(this.reviews.reduce((acc, r) => acc + r.rating, 0) / this.reviews.length).toFixed(1);
  }
};

module.exports = mongoose.model('Product', productSchema);
