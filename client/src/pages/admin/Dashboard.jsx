import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../api/api';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  
  // Users lists tab state
  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState('overview'); // 'overview' | 'orders' | 'users'

  // Orders list state
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await adminAPI.getStats();
      if (res.data?.success) {
        setStats(res.data.data);
      }
    } catch (err) {
      setErrorMsg('Failed to load dashboard statistics.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      setUsersLoading(true);
      const res = await adminAPI.getUsers();
      if (res.data?.success) {
        setUsers(res.data.data);
      }
    } catch (err) {
      console.error("Failed to load users:", err);
    } finally {
      setUsersLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      setOrdersLoading(true);
      const res = await adminAPI.getAllOrders();
      if (res.data?.success) {
        setOrders(res.data.data);
      }
    } catch (err) {
      console.error("Failed to load orders:", err);
    } finally {
      setOrdersLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    if (activeSubTab === 'users') {
      fetchUsers();
    } else if (activeSubTab === 'orders') {
      fetchOrders();
    }
  }, [activeSubTab]);

  const handleUpdateStatus = async (id, status) => {
    setUpdatingOrderId(id);
    try {
      const res = await adminAPI.updateOrderStatus(id, status);
      if (res.data?.success) {
        // Refresh local orders list
        if (activeSubTab === 'orders') {
          fetchOrders();
        } else {
          fetchStats(); // Update dashboard overview recent orders
        }
      }
    } catch (err) {
      console.error("Failed to update status:", err);
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      const res = await adminAPI.deleteUser(id);
      if (res.data?.success) {
        fetchUsers();
        fetchStats();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete user');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 border border-yellow-200';
      case 'processing': return 'bg-blue-light text-blue border border-blue/20';
      case 'shipped': return 'bg-teal-100 text-teal-800 border border-teal-200';
      case 'delivered': return 'bg-green-100 text-green border border-green/20';
      case 'cancelled': return 'bg-red-50 text-red border border-red/10';
      default: return 'bg-gray-150 text-gray-700';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-12 h-12 border-4 border-blue border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-[1280px] mx-auto px-5 py-10">
      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-extrabold font-syne text-gray-800">⚡ Store Control Room</h1>
          <p className="text-gray-500 mt-1">Platform management, sales metrics, order fulfillment, and user access</p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/admin/products"
            className="bg-teal hover:bg-teal/95 text-white font-bold px-5 py-2.5 rounded-lg text-sm shadow-md transition-colors"
          >
            📦 Manage Products
          </Link>
          <Link
            to="/profile"
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold px-5 py-2.5 rounded-lg text-sm transition-colors"
          >
            ← My Account
          </Link>
        </div>
      </div>

      {errorMsg && (
        <div className="bg-red-50 border-l-4 border-red text-red p-4 rounded text-sm mb-6 flex items-center gap-3">
          <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span>{errorMsg}</span>
        </div>
      )}

      {/* DASHBOARD TABS */}
      <div className="flex gap-2 border-b border-gray-200 mb-8 overflow-x-auto hide-scrollbar">
        <button
          onClick={() => setActiveSubTab('overview')}
          className={`px-5 py-3 border-b-2 font-bold text-sm whitespace-nowrap cursor-pointer transition-all ${activeSubTab === 'overview' ? 'border-blue text-blue' : 'border-transparent text-gray-550 hover:text-blue'}`}
        >
          📈 Stats Overview
        </button>
        <button
          onClick={() => setActiveSubTab('orders')}
          className={`px-5 py-3 border-b-2 font-bold text-sm whitespace-nowrap cursor-pointer transition-all ${activeSubTab === 'orders' ? 'border-blue text-blue' : 'border-transparent text-gray-550 hover:text-blue'}`}
        >
          🛒 All Orders ({stats?.totalOrders})
        </button>
        <button
          onClick={() => setActiveSubTab('users')}
          className={`px-5 py-3 border-b-2 font-bold text-sm whitespace-nowrap cursor-pointer transition-all ${activeSubTab === 'users' ? 'border-blue text-blue' : 'border-transparent text-gray-550 hover:text-blue'}`}
        >
          👤 User Accounts
        </button>
      </div>

      {/* STATS OVERVIEW TAB */}
      {activeSubTab === 'overview' && stats && (
        <div className="space-y-8 animate-fadeIn">
          {/* Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <span className="text-gray-400 text-xs font-bold uppercase tracking-wider block">Total Revenue</span>
              <div className="flex justify-between items-end mt-2">
                <span className="text-2xl font-extrabold text-blue font-syne">${stats.totalRevenue.toFixed(2)}</span>
                <span className="text-[10px] bg-green/10 text-green font-bold px-2 py-0.5 rounded">Excl. Cancelled</span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <span className="text-gray-400 text-xs font-bold uppercase tracking-wider block">Total Orders</span>
              <div className="flex justify-between items-end mt-2">
                <span className="text-2xl font-extrabold text-gray-800 font-syne">{stats.totalOrders}</span>
                <span className="text-[10px] text-gray-400 font-bold bg-gray-50 border border-gray-100 px-2 py-0.5 rounded">Cumulative</span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <span className="text-gray-400 text-xs font-bold uppercase tracking-wider block">Total Products</span>
              <div className="flex justify-between items-end mt-2">
                <span className="text-2xl font-extrabold text-teal font-syne">{stats.totalProducts}</span>
                <span className="text-[10px] text-teal bg-teal/10 font-bold px-2 py-0.5 rounded">Inventory items</span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <span className="text-gray-400 text-xs font-bold uppercase tracking-wider block">Active Users</span>
              <div className="flex justify-between items-end mt-2">
                <span className="text-2xl font-extrabold text-orange font-syne">{stats.totalUsers}</span>
                <span className="text-[10px] text-orange bg-orange/10 font-bold px-2 py-0.5 rounded">Excl. Admins</span>
              </div>
            </div>
          </div>

          {/* Quick List Row */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8">
            
            {/* Recent Orders Overview */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold font-syne text-gray-800 mb-5 pb-3 border-b border-gray-100 flex justify-between items-center">
                <span>Recent Transactions</span>
                <button onClick={() => setActiveSubTab('orders')} className="text-xs font-bold text-blue hover:underline">View All Orders →</button>
              </h2>
              
              {stats.recentOrders.length === 0 ? (
                <p className="text-center text-gray-400 py-10 text-sm">No orders yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-semibold text-gray-600">
                    <thead>
                      <tr className="text-gray-400 border-b border-gray-100 pb-2">
                        <th className="py-2.5">ID</th>
                        <th className="py-2.5">Customer</th>
                        <th className="py-2.5">Amount</th>
                        <th className="py-2.5">Status</th>
                        <th className="py-2.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {stats.recentOrders.map(order => (
                        <tr key={order._id} className="hover:bg-gray-50/50">
                          <td className="py-3.5 font-mono text-[10px] font-bold text-gray-800">{order._id.slice(-8)}</td>
                          <td className="py-3.5">
                            <div className="font-bold text-gray-700">{order.user?.name}</div>
                            <div className="text-[10px] text-gray-450">{order.user?.email}</div>
                          </td>
                          <td className="py-3.5 text-blue font-bold">${order.total.toFixed(2)}</td>
                          <td className="py-3.5">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${getStatusBadge(order.status)}`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="py-3.5 text-right">
                            <select
                              disabled={updatingOrderId === order._id}
                              value={order.status}
                              onChange={(e) => handleUpdateStatus(order._id, e.target.value)}
                              className="border border-gray-200 rounded px-1.5 py-1 text-[11px] outline-none cursor-pointer focus:border-blue bg-white"
                            >
                              <option value="pending">Pending</option>
                              <option value="processing">Processing</option>
                              <option value="shipped">Shipped</option>
                              <option value="delivered">Delivered</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Inventory Stock Alerts */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 h-fit">
              <h2 className="text-lg font-bold font-syne text-gray-800 mb-5 pb-3 border-b border-gray-100 flex items-center gap-2">
                ⚠️ Low Stock Alerts
              </h2>

              {stats.lowStock.length === 0 ? (
                <div className="text-center py-10 text-gray-400">
                  <div className="text-3xl mb-2">🎉</div>
                  <p className="text-xs">All inventory items are well supplied!</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-100 flex flex-col gap-3">
                  {stats.lowStock.map(product => (
                    <div key={product._id} className="flex gap-3 py-2 items-center justify-between">
                      <div className="flex gap-2.5 items-center min-w-0">
                        <img 
                          src={product.img} 
                          alt={product.name} 
                          className="w-10 h-10 object-contain bg-gray-50 border border-gray-100 rounded p-1 flex-shrink-0"
                          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80'; }}
                        />
                        <div className="min-w-0">
                          <span className="text-[12px] font-bold text-gray-800 truncate block">{product.name}</span>
                          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wide bg-gray-100 px-1.5 py-0.5 rounded capitalize block mt-0.5 w-fit">{product.category}</span>
                        </div>
                      </div>
                      <span className={`text-xs font-bold px-2 py-1 rounded ${product.stock === 0 ? 'bg-red-50 text-red border border-red/10' : 'bg-orange/10 text-orange'}`}>
                        {product.stock} left
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* ALL ORDERS TAB */}
      {activeSubTab === 'orders' && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 animate-fadeIn">
          <h2 className="text-xl font-bold font-syne text-gray-800 mb-6">Store Invoices & In-flow</h2>
          
          {ordersLoading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-4 border-blue border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : orders.length === 0 ? (
            <p className="text-center text-gray-400 py-10">No orders placed on the store yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-semibold text-gray-600">
                <thead>
                  <tr className="text-gray-400 border-b border-gray-150 pb-2">
                    <th className="py-3">Order ID</th>
                    <th className="py-3">Date</th>
                    <th className="py-3">Customer</th>
                    <th className="py-3">Address</th>
                    <th className="py-3">Products</th>
                    <th className="py-3">Total Cost</th>
                    <th className="py-3">Status</th>
                    <th className="py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {orders.map(order => (
                    <tr key={order._id} className="hover:bg-gray-50/50">
                      <td className="py-4 font-mono text-[10px] font-bold text-gray-800 select-all">{order._id}</td>
                      <td className="py-4 whitespace-nowrap text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td className="py-4">
                        <div className="font-bold text-gray-800">{order.user?.name}</div>
                        <div className="text-[10px] text-gray-400 font-medium mt-0.5">{order.user?.email}</div>
                      </td>
                      <td className="py-4 max-w-[200px]">
                        <p className="truncate text-gray-450 text-[11px]" title={`${order.shippingAddress.address}, ${order.shippingAddress.city}`}>
                          {order.shippingAddress.address}, {order.shippingAddress.city}
                        </p>
                      </td>
                      <td className="py-4">
                        <div className="flex flex-col gap-0.5 text-[11px] max-w-[200px]">
                          {order.items.map(item => (
                            <span key={item._id} className="truncate text-gray-500 font-medium">
                              • {item.name} <span className="text-gray-400">({item.qty})</span>
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 text-blue font-extrabold text-sm">${order.total.toFixed(2)}</td>
                      <td className="py-4">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold capitalize ${getStatusBadge(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4 text-right">
                        <select
                          disabled={updatingOrderId === order._id}
                          value={order.status}
                          onChange={(e) => handleUpdateStatus(order._id, e.target.value)}
                          className="border border-gray-200 rounded px-2 py-1 text-xs outline-none cursor-pointer focus:border-blue bg-white font-bold"
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* USER ACCOUNTS TAB */}
      {activeSubTab === 'users' && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 animate-fadeIn">
          <h2 className="text-xl font-bold font-syne text-gray-800 mb-6">User Accounts Registry</h2>

          {usersLoading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-4 border-blue border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-semibold text-gray-600">
                <thead>
                  <tr className="text-gray-400 border-b border-gray-150 pb-2">
                    <th className="py-3">Profile Photo</th>
                    <th className="py-3">Unique ID</th>
                    <th className="py-3">Full Name</th>
                    <th className="py-3">Email Address</th>
                    <th className="py-3">System Access Role</th>
                    <th className="py-3">Member Since</th>
                    <th className="py-3 text-right">Access Controls</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {users.map(u => (
                    <tr key={u._id} className="hover:bg-gray-50/50">
                      <td className="py-4">
                        <div className="w-9 h-9 bg-blue-light text-blue rounded-full flex items-center justify-center font-bold text-xs">
                          {u.avatar ? (
                            <img src={u.avatar} alt={u.name} className="w-full h-full rounded-full object-cover" />
                          ) : (
                            u.name.slice(0, 2).toUpperCase()
                          )}
                        </div>
                      </td>
                      <td className="py-4 font-mono text-[10px] font-bold text-gray-400">{u._id}</td>
                      <td className="py-4 font-bold text-gray-800">{u.name}</td>
                      <td className="py-4 text-gray-500 font-medium">{u.email}</td>
                      <td className="py-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${u.role === 'admin' ? 'bg-teal/10 text-teal' : 'bg-gray-100 text-gray-500'}`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="py-4 text-gray-400">{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td className="py-4 text-right">
                        {u.role !== 'admin' ? (
                          <button
                            onClick={() => handleDeleteUser(u._id)}
                            className="bg-transparent border-none text-red hover:underline text-xs font-bold cursor-pointer transition-all"
                          >
                            Revoke Access (Delete)
                          </button>
                        ) : (
                          <span className="text-[10px] font-bold text-gray-400 italic">Protected Admin</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

    </div>
  );
};

export default Dashboard;
