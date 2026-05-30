const Order   = require('../models/Order');
const Product = require('../models/Product');

/**
 * @desc  Create new order
 * @route POST /api/orders
 * @access Private
 */
const createOrder = async (req, res, next) => {
  try {
    const { items, shippingAddress } = req.body;

    if (!items || items.length === 0) {
      res.status(400);
      throw new Error('No order items provided');
    }

    // Calculate amounts server-side (never trust client totals)
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product || item.id);
      if (!product) {
        res.status(404);
        throw new Error(`Product not found: ${item.product || item.id}`);
      }
      if (product.stock < item.qty) {
        res.status(400);
        throw new Error(`Insufficient stock for: ${product.name}`);
      }

      const lineTotal = product.price * item.qty;
      subtotal += lineTotal;

      orderItems.push({
        product: product._id,
        name:    product.name,
        img:     product.img,
        price:   product.price,
        qty:     item.qty,
      });

      // Decrease stock
      product.stock -= item.qty;
      await product.save();
    }

    const tax          = +(subtotal * 0.08).toFixed(2);
    const shippingCost = subtotal >= 50 ? 0 : 10;
    const total        = +(subtotal + tax + shippingCost).toFixed(2);

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      shippingAddress,
      subtotal: +subtotal.toFixed(2),
      tax,
      shippingCost,
      total,
    });

    res.status(201).json({ success: true, message: 'Order placed successfully', data: order });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc  Get current user's orders
 * @route GET /api/orders/mine
 * @access Private
 */
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .populate('items.product', 'name img');

    res.json({ success: true, data: orders });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc  Get single order by ID
 * @route GET /api/orders/:id
 * @access Private
 */
const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');
    if (!order) {
      res.status(404);
      throw new Error('Order not found');
    }

    // Users can only see their own orders; admins can see all
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Not authorized to view this order');
    }

    res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc  Get ALL orders (admin)
 * @route GET /api/orders
 * @access Private/Admin
 */
const getAllOrders = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const query = status ? { status } : {};

    const [orders, total] = await Promise.all([
      Order.find(query)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(Number(limit))
        .populate('user', 'name email'),
      Order.countDocuments(query),
    ]);

    res.json({ success: true, data: orders, total });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc  Update order status (admin)
 * @route PUT /api/orders/:id/status
 * @access Private/Admin
 */
const updateOrderStatus = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      res.status(404);
      throw new Error('Order not found');
    }

    order.status = req.body.status || order.status;
    if (req.body.status === 'delivered') {
      order.isDelivered = true;
      order.deliveredAt = new Date();
    }

    await order.save();
    res.json({ success: true, message: 'Order status updated', data: order });
  } catch (error) {
    next(error);
  }
};

module.exports = { createOrder, getMyOrders, getOrderById, getAllOrders, updateOrderStatus };
