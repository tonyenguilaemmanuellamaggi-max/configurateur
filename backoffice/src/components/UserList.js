import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    fetchUsers();
  }, [name, email]);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users', { params: { name, email } });
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Users</h1>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <ul>
        {users.map(user => (
          <li key={user._id}>
            {user.name} ({user.email})
            <Link to={`/users/${user._id}`}>Details</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;