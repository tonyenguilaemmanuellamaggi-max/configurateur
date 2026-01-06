import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const ComponentForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    category: '', brand: '', title: '', description: '', model: '', specs: {}, image: ''
  });

  useEffect(() => {
    if (id) {
      fetchComponent();
    }
  }, [id]);

  const fetchComponent = async () => {
    try {
      const res = await api.get(`/components/${id}`);
      setFormData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await api.put(`/components/${id}`, formData);
      } else {
        await api.post('/components', formData);
      }
      navigate('/components');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="category" value={formData.category} onChange={handleChange} placeholder="Category" />
      <input name="brand" value={formData.brand} onChange={handleChange} placeholder="Brand" />
      <input name="title" value={formData.title} onChange={handleChange} placeholder="Title" />
      <input name="description" value={formData.description} onChange={handleChange} placeholder="Description" />
      <input name="model" value={formData.model} onChange={handleChange} placeholder="Model" />
      <input name="image" value={formData.image} onChange={handleChange} placeholder="Image URL" />
      {/* Specs as JSON input for simplicity */}
      <textarea name="specs" value={JSON.stringify(formData.specs)} onChange={(e) => setFormData({ ...formData, specs: JSON.parse(e.target.value) })} placeholder="Specs JSON" />
      <button type="submit">Save</button>
    </form>
  );
};

export default ComponentForm;