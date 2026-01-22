import React, { useState, useEffect } from 'react';
import { itemsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const ItemsList = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const data = await itemsAPI.getAll();
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await itemsAPI.create({ title, description });
      setTitle('');
      setDescription('');
      fetchItems();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await itemsAPI.delete(id);
      fetchItems();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>Items Management</h2>
      <p>Welcome, {user?.username}!</p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <button type="submit">Create Item</button>
      </form>

      {error && <div style={{ color: 'red' }}>{error}</div>}

      <div>
        {items.map(item => (
          <div key={item._id} style={{ border: '1px solid #ddd', padding: '10px', margin: '10px 0' }}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <small>{new Date(item.createdAt).toLocaleString()}</small>
            <button onClick={() => handleDelete(item._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ItemsList;