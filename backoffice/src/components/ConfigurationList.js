import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const ConfigurationList = () => {
  const [configs, setConfigs] = useState([]);
  const [user, setUser] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    fetchConfigs();
  }, [user, date]);

  const fetchConfigs = async () => {
    try {
      // Note: API doesn't have filters for configs in user routes, but admin can get all. For simplicity, get all if admin.
      const res = await api.get('/configurations');  // Adjust if needed for admin
      setConfigs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete?')) {
      try {
        await api.delete(`/configurations/${id}`);
        fetchConfigs();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div>
      <h1>Configurations</h1>
      <input placeholder="User ID" value={user} onChange={(e) => setUser(e.target.value)} />
      <input placeholder="Date" value={date} onChange={(e) => setDate(e.target.value)} />
      <ul>
        {configs.map(config => (
          <li key={config._id}>
            {config.name} (User: {config.user})
            <Link to={`/configurations/${config._id}`}>Details</Link>
            <button onClick={() => handleDelete(config._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ConfigurationList;