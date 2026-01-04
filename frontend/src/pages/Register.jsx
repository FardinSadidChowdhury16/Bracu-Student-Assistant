// frontend/src/pages/Register.jsx

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const USERS_KEY = 'registeredUsers'; // localStorage key

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMsg('');
    setLoading(true);

    try {
      const email = form.email.trim().toLowerCase();
      const name = form.name.trim();
      const password = form.password;

      if (!email || !name || !password) {
        setMsg('Please fill all required fields.');
        setLoading(false);
        return;
      }

      if (password.length < 6) {
        setMsg('Password must be at least 6 characters.');
        setLoading(false);
        return;
      }

      // Read existing users from localStorage
      const saved = localStorage.getItem(USERS_KEY);
      const users = saved ? JSON.parse(saved) : [];

      // Check if email already registered
      const exists = users.find((u) => u.email === email);
      if (exists) {
        setMsg('This email is already registered. Please login.');
        setLoading(false);
        return;
      }

      const newUser = {
        id: Date.now().toString(),
        name,
        email,
        password, // for demo only – not hashed
        role: 'user',
      };

      users.push(newUser);
      localStorage.setItem(USERS_KEY, JSON.stringify(users));

      setMsg('Registration successful. You can now login.');
      setLoading(false);

      // Optional: redirect to login after a short delay
      setTimeout(() => navigate('/login'), 1000);
    } catch (err) {
      console.error('REGISTER ERROR:', err);
      setMsg('Unexpected error: ' + err.message);
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h1 className="page-title">Create User Account</h1>
      <p className="page-subtitle">Register as a BRACU Student Assistant user.</p>

      <section className="form-card">
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-field">
            <label>Name*</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-field">
            <label>Email*</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-field">
            <label>Password* (min 6 characters)</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              minLength={6}
            />
          </div>
          <button type="submit" className="button-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Register'}
          </button>
        </form>

        {msg && (
          <p
            className={
              'status-text ' + (msg.toLowerCase().includes('error') ? 'error' : 'success')
            }
          >
            {msg}
          </p>
        )}
      </section>
    </div>
  );
}

export default Register;