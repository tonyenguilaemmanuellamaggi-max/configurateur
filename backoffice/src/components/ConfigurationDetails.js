import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

const ConfigurationDetails = () => {
  const { id } = useParams();
  const [config, setConfig] = useState(null);
  const [totalCost, setTotalCost] = useState(0);

  useEffect(() => {
    fetchConfig();
  }, [id]);

  const fetchConfig = async () => {
    try {
      const res = await api.get(`/configurations/${id}`);
      setConfig(res.data);
      // Calculate total
      const costRes = await api.post('/configurations/calculate', { components: res.data.components });
      setTotalCost(costRes.data.totalCost);
    } catch (err) {
      console.error(err);
    }
  };

  const handleExport = async () => {
    try {
      const res = await api.get(`/configurations/${id}/export`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'config.pdf');
      document.body.appendChild(link);
      link.click();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      {config && (
        <>
          <h1>{config.name}</h1>
          <p>Total Cost: {totalCost}</p>
          <h2>Components</h2>
          <ul>
            {config.components.map(comp => (
              <li key={comp._id}>{comp.title}</li>
            ))}
          </ul>
          <button onClick={handleExport}>Export PDF</button>
        </>
      )}
    </div>
  );
};

export default ConfigurationDetails;