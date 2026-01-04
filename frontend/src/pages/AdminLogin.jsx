// frontend/src/pages/AdminLogin.jsx
// ADMIN LOGIN (role = 'admin' if credentials match)

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

// Hard-coded admin credentials for demo
const ADMIN_EMAIL = 'admin@bracu.edu';
const ADMIN_PASSWORD = 'admin123';

function AdminLogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [msg, setMsg] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMsg('');

    const email = form.email.trim();
    const password = form.password.trim();

    if (!email || !password) {
      setMsg('Please enter email and password.');
      return;
    }

    // Check admin credentials
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const userData = {
        _id: 'admin-id',
        name: 'Admin',
        email,
        role: 'admin',
      };

      login(userData, null);
      navigate('/');
    } else {
      setMsg('Invalid admin credentials.');
    }
  };

  return (
    <div className="page">
      <h1 className="page-title">Admin Login</h1>
      <p className="page-subtitle">
        Only authorized admins should login here. (Demo: use {ADMIN_EMAIL} / {ADMIN_PASSWORD})
      </p>

      <section className="form-card">
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-field">
            <label>Admin Email*</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-field">
            <label>Admin Password*</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="button-primary">
            Login as Admin
          </button>
        </form>

        {msg && <p className="status-text error">{msg}</p>}
      </section>
    </div>
  );
}

export default AdminLogin;