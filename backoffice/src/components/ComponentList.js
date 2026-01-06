import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const ComponentList = () => {
  const [components, setComponents] = useState([]);
  const [category, setCategory] = useState('');
  const [brand, setBrand] = useState('');

  useEffect(() => {
    fetchComponents();
  }, [category, brand]);

  const fetchComponents = async () => {
    try {
      const res = await api.get('/components', { params: { category, brand } });
      setComponents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete?')) {
      try {
        await api.delete(`/components/${id}`);
        fetchComponents();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div>
      <h1>Components</h1>
      <Link to="/components/add">Add Component</Link>
      <input placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} />
      <input placeholder="Brand" value={brand} onChange={(e) => setBrand(e.target.value)} />
      <ul>
        {components.map(comp => (
          <li key={comp._id}>
            {comp.title} ({comp.brand})
            <Link to={`/components/edit/${comp._id}`}>Edit</Link>
            <button onClick={() => handleDelete(comp._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ComponentList;