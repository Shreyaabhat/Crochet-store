import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const OrderDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && id) {
      fetchOrder();
    }
  }, [user, id]);

  const fetchOrder = async () => {
    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` }
      };
      const { data } = await axios.get(`http://localhost:5000/api/orders/${id}`, config);
      setOrder(data);
    } catch (error) {
      console.error('Error fetching order:', error);
    } finally {
      setLoading(false);
    }
  };

  const orderStages = [
    'Pending',
    'Yarn Preparation',
    'Crocheting',
    'Finishing',
    'Quality Check',
    'Packed',
    'Shipped',
    'Delivered'
  ];

  const getCurrentStageIndex = () => {
    return orderStages.indexOf(order?.orderStatus || 'Pending');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-rose-50">
        <div className="text-6xl animate-spin">🧶</div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-rose-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Order Not Found</h2>
          <Link to="/orders" className="text-amber-600 hover:text-amber-700">Back to Orders</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-rose-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-6">
          <Link to="/orders" className="text-amber-600 hover:text-amber-700 font-semibold">
            ← Back to Orders
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            Order #{order._id.slice(-8).toUpperCase()}
          </h1>

          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Order Progress</h2>
            <div className="relative">
              <div className="flex justify-between mb-2">
                {orderStages.map((stage, index) => (
                  <div key={stage} className="flex flex-col items-center" style={{width: `${100/orderStages.length}%`}}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                      index <= getCurrentStageIndex()
                        ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-white'
                        : 'bg-gray-300 text-gray-600'
                    }`}>
                      {index + 1}
                    </div>
                    <p className={`text-xs mt-2 text-center ${
                      index <= getCurrentStageIndex() ? 'text-gray-800 font-semibold' : 'text-gray-500'
                    }`}>
                      {stage}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="font-bold text-gray-800 mb-3">Shipping Address</h3>
              <div className="text-gray-700">
                <p>{order.shippingAddress.street}</p>
                <p>{order.shippingAddress.city}, {order.shippingAddress.state}</p>
                <p>{order.shippingAddress.pincode}</p>
                <p className="mt-2">Phone: {order.shippingAddress.phone}</p>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-gray-800 mb-3">Payment Info</h3>
              <div className="text-gray-700">
                <p>Method: <span className="font-semibold">{order.paymentMethod}</span></p>
                <p>Status: <span className={`font-semibold ${order.isPaid ? 'text-green-600' : 'text-yellow-600'}`}>
                  {order.isPaid ? 'Paid' : 'Pending'}
                </span></p>
                {order.trackingNumber && (
                  <p className="mt-2">Tracking: <span className="font-semibold">{order.trackingNumber}</span></p>
                )}
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gray-800 mb-4">Order Items</h3>
            <div className="space-y-4">
              {order.orderItems.map((item, index) => (
                <div key={index} className="flex items-center space-x-4 pb-4 border-b last:border-b-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-rose-100 rounded-lg flex-shrink-0">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-lg" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-3xl">🧶</div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800">{item.name}</h4>
                    {item.selectedColor && <p className="text-sm text-gray-600">Color: {item.selectedColor}</p>}
                    {item.selectedSize && <p className="text-sm text-gray-600">Size: {item.selectedSize}</p>}
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-800">₹{item.price}</p>
                    <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t">
            <div className="max-w-sm ml-auto space-y-2">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal:</span>
                <span>₹{order.itemsPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Shipping:</span>
                <span>₹{order.shippingPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Tax:</span>
                <span>₹{order.taxPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xl font-bold text-gray-800 pt-2 border-t">
                <span>Total:</span>
                <span>₹{order.totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
