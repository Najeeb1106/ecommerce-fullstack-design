const User    = require('../models/User');
const Product = require('../models/Product');
const Order   = require('../models/Order');

/**
 * @desc  Admin dashboard stats
 * @route GET /api/admin/stats
 * @access Private/Admin
 */
const getDashboardStats = async (req, res, next) => {
  try {
    const [totalProducts, totalUsers, totalOrders, orders] = await Promise.all([
      Product.countDocuments(),
      User.countDocuments({ role: 'user' }),
      Order.countDocuments(),
      Order.find().select('total status createdAt'),
    ]);

    const totalRevenue = orders
      .filter(o => o.status !== 'cancelled')
      .reduce((sum, o) => sum + o.total, 0);

    const lowStock = await Product.find({ stock: { $lte: 5 } })
      .select('name stock img category')
      .sort({ stock: 1 })
      .limit(10);

    const recentOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('user', 'name email');

    res.json({
      success: true,
      data: {
        totalProducts,
        totalUsers,
        totalOrders,
        totalRevenue: +totalRevenue.toFixed(2),
        lowStock,
        recentOrders,
        ordersByStatus: {
          pending:    orders.filter(o => o.status === 'pending').length,
          processing: orders.filter(o => o.status === 'processing').length,
          shipped:    orders.filter(o => o.status === 'shipped').length,
          delivered:  orders.filter(o => o.status === 'delivered').length,
          cancelled:  orders.filter(o => o.status === 'cancelled').length,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc  Get all users (admin)
 * @route GET /api/admin/users
 * @access Private/Admin
 */
const getAllUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const [users, total] = await Promise.all([
      User.find().sort({ createdAt: -1 }).skip((page-1)*limit).limit(Number(limit)),
      User.countDocuments(),
    ]);
    res.json({ success: true, data: users, total });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc  Delete user (admin)
 * @route DELETE /api/admin/users/:id
 * @access Private/Admin
 */
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }
    if (user.role === 'admin') {
      res.status(400);
      throw new Error('Cannot delete admin user');
    }
    await user.deleteOne();
    res.json({ success: true, message: 'User deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboardStats, getAllUsers, deleteUser };
