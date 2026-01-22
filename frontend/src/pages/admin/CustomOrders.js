import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AdminCustomOrders = () => {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [customOrders, setCustomOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAdmin) {
      navigate('/');
      return;
    }
    fetchCustomOrders();
  }, [isAdmin, navigate]);

  const fetchCustomOrders = async () => {
    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` }
      };
      const { data } = await axios.get('http://localhost:5000/api/admin/custom-orders', config);
      setCustomOrders(data);
    } catch (error) {
      console.error('Error fetching custom orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Submitted': 'bg-blue-100 text-blue-700',
      'Under Review': 'bg-yellow-100 text-yellow-700',
      'Quoted': 'bg-purple-100 text-purple-700',
      'Approved': 'bg-green-100 text-green-700',
      'In Progress': 'bg-orange-100 text-orange-700',
      'Completed': 'bg-emerald-100 text-emerald-700',
      'Rejected': 'bg-red-100 text-red-700'
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-rose-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Custom Order Requests</h1>

        {loading ? (
          <div className="text-center py-20">
            <div className="text-6xl animate-spin">🧶</div>
          </div>
        ) : customOrders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="text-8xl mb-4">✨</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No Custom Orders Yet</h2>
            <p className="text-gray-600">Custom order requests will appear here</p>
          </div>
        ) : (
          <div className="space-y-6">
            {customOrders.map((order) => (
              <div key={order._id} className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {order.productType} - {order.size}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Customer: {order.user?.name} ({order.contactEmail})
                    </p>
                    <p className="text-sm text-gray-600">
                      Phone: {order.contactPhone}
                    </p>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-1">Colors:</p>
                  <div className="flex flex-wrap gap-2">
                    {order.selectedColors.map((color, index) => (
                      <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                        {color}
                      </span>
                    ))}
                  </div>
                </div>

                {order.customText && (
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-1">Custom Text:</p>
                    <p className="text-gray-600">{order.customText}</p>
                  </div>
                )}

                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-1">Description:</p>
                  <p className="text-gray-600">{order.description}</p>
                </div>

                <div className="text-sm text-gray-500">
                  Submitted: {new Date(order.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminCustomOrders;

