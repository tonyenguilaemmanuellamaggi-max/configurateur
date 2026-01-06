import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import ComponentList from './components/ComponentList';
import ComponentForm from './components/ComponentForm';
import UserList from './components/UserList';
import UserDetails from './components/UserDetails';
import ConfigurationList from './components/ConfigurationList';
import ConfigurationDetails from './components/ConfigurationDetails';
import PartnerList from './components/PartnerList';
import PartnerForm from './components/PartnerForm';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/components" element={<ComponentList />} />
        <Route path="/components/add" element={<ComponentForm />} />
        <Route path="/components/edit/:id" element={<ComponentForm />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/users/:id" element={<UserDetails />} />
        <Route path="/configurations" element={<ConfigurationList />} />
        <Route path="/configurations/:id" element={<ConfigurationDetails />} />
        <Route path="/partners" element={<PartnerList />} />
        <Route path="/partners/add" element={<PartnerForm />} />
        <Route path="/partners/edit/:id" element={<PartnerForm />} />
      </Routes>
    </Router>
  );
}

export default App;