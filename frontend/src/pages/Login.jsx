// frontend/src/pages/Login.jsx
// USER LOGIN – only for registered users stored in localStorage

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const USERS_KEY = 'registeredUsers'; // same key as in Register.jsx

function Login() {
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

    const email = form.email.trim().toLowerCase();
    const password = form.password;

    if (!email || !password) {
      setMsg('Please enter email and password.');
      return;
    }

    const saved = localStorage.getItem(USERS_KEY);
    const users = saved ? JSON.parse(saved) : [];

    // Find user with matching email & password
    const found = users.find((u) => u.email === email && u.password === password);

    if (!found) {
      setMsg('No account found or wrong password. Please register first.');
      return;
    }

    const userData = {
      _id: found.id,
      name: found.name,
      email: found.email,
      role: found.role || 'user',
    };

    login(userData, null); // no JWT token (frontend-only auth)
    navigate('/');
  };

  return (
    <div className="page">
      <h1 className="page-title">User Login</h1>
      <p className="page-subtitle">
        Login as a registered BRACU user. If you do not have an account, please register first.
      </p>

      <section className="form-card">
        <form onSubmit={handleSubmit} className="form-grid">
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
            <label>Password*</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="button-primary">
            Login as User
          </button>
        </form>

        {msg && <p className="status-text error">{msg}</p>}
      </section>
    </div>
  );
}

export default Login;