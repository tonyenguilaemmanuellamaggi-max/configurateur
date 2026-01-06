import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const PartnerForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', url: '', affiliationDetails: {}
  });

  useEffect(() => {
    if (id) {
      fetchPartner();
    }
  }, [id]);

  const fetchPartner = async () => {
    try {
      const res = await api.get(`/partners/${id}`);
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
        await api.put(`/partners/${id}`, formData);
      } else {
        await api.post('/partners', formData);
      }
      navigate('/partners');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" />
      <input name="url" value={formData.url} onChange={handleChange} placeholder="URL" />
      <textarea name="affiliationDetails" value={JSON.stringify(formData.affiliationDetails)} onChange={(e) => setFormData({ ...formData, affiliationDetails: JSON.parse(e.target.value) })} placeholder="Affiliation JSON" />
      <button type="submit">Save</button>
    </form>
  );
};

export default PartnerForm;