import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const PartnerList = () => {
  const [partners, setPartners] = useState([]);

  useEffect(() => {
    fetchPartners();
  }, []);

  const fetchPartners = async () => {
    try {
      const res = await api.get('/partners');
      setPartners(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete?')) {
      try {
        await api.delete(`/partners/${id}`);
        fetchPartners();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div>
      <h1>Partners</h1>
      <Link to="/partners/add">Add Partner</Link>
      <ul>
        {partners.map(partner => (
          <li key={partner._id}>
            {partner.name}
            <Link to={`/partners/edit/${partner._id}`}>Edit</Link>
            <button onClick={() => handleDelete(partner._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PartnerList;