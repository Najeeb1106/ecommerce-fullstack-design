const express = require('express');
const { getDashboardStats, getAllUsers, deleteUser } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect, admin); // All admin routes protected

router.get('/stats',       getDashboardStats);
router.get('/users',       getAllUsers);
router.delete('/users/:id', deleteUser);

module.exports = router;
