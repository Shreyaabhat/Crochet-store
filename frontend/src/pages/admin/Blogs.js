import React, { useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminBlogs = () => {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdmin) {
      navigate('/');
    }
  }, [isAdmin, navigate]);

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-rose-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Manage Blog Posts</h1>
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <div className="text-8xl mb-4">📝</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Blog Management</h2>
          <p className="text-gray-600">Blog management interface coming soon!</p>
        </div>
      </div>
    </div>
  );
};

export default AdminBlogs;