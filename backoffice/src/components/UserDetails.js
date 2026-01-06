import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

const UserDetails = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUser();
  }, [id]);

  const fetchUser = async () => {
    try {
      const res = await api.get(`/users/${id}`);
      setUser(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      {user && (
        <>
          <h1>{user.name}</h1>
          <p>Email: {user.email}</p>
          <h2>Configurations</h2>
          <ul>
            {user.configurations?.map(config => (
              <li key={config._id}>{config.name}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default UserDetails;