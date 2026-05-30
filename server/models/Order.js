const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  name:     { type: String, required: true },
  img:      { type: String },
  price:    { type: Number, required: true },
  qty:      { type: Number, required: true, min: 1 },
});

const shippingSchema = new mongoose.Schema({
  fullName:  { type: String, required: true },
  address:   { type: String, required: true },
  city:      { type: String, required: true },
  postalCode:{ type: String, required: true },
  country:   { type: String, required: true },
  phone:     { type: String, default: '' },
});

const orderSchema = new mongoose.Schema({
  user:            { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items:           [orderItemSchema],
  shippingAddress: shippingSchema,
  subtotal:        { type: Number, required: true },
  tax:             { type: Number, required: true },
  shippingCost:    { type: Number, default: 0 },
  total:           { type: Number, required: true },
  status:          { type: String, enum: ['pending','processing','shipped','delivered','cancelled'], default: 'pending' },
  isPaid:          { type: Boolean, default: false },
  paidAt:          { type: Date },
  isDelivered:     { type: Boolean, default: false },
  deliveredAt:     { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
