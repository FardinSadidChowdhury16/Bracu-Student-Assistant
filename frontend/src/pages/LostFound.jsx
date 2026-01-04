import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { API_BASE, ADMIN_SECRET } from '../lib/apiConfig.js';

function LostFound() {
  const { isAdmin, user } = useAuth();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    type: 'lost',
    title: '',
    description: '',
    location: '',
    date: '',
    contact: '',
  });
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    setLoading(true);
    const res = await fetch(`${API_BASE}/api/lost-found`);
    const data = await res.json();
    setItems(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    const payload = { ...form, postedBy: user?.name || 'Anonymous' };

    const res = await fetch(`${API_BASE}/api/lost-found`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setMsg('Error: ' + (data.error || 'Failed'));
      return;
    }

    setItems((prev) => [data, ...prev]);
    setMsg('Posted successfully.');
    setForm({ type: 'lost', title: '', description: '', location: '', date: '', contact: '' });
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this item?')) return;

    const res = await fetch(`${API_BASE}/api/lost-found/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-secret': ADMIN_SECRET },
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      alert('Delete failed: ' + (data.error || 'Failed'));
      return;
    }

    setItems((prev) => prev.filter((x) => x._id !== id));
  };

  return (
    <div className="page">
      <h1 className="page-title">Lost &amp; Found</h1>
      <p className="page-subtitle">Post lost or found items and search below.</p>

      <section className="form-card">
        <h2 style={{ marginTop: 0 }}>Create a Post</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-field">
            <label>Type</label>
            <select name="type" value={form.type} onChange={handleChange}>
              <option value="lost">Lost</option>
              <option value="found">Found</option>
            </select>
          </div>

          <div className="form-field">
            <label>Title*</label>
            <input name="title" value={form.title} onChange={handleChange} required />
          </div>

          <div className="form-field">
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} />
          </div>

          <div className="form-field">
            <label>Location</label>
            <input name="location" value={form.location} onChange={handleChange} />
          </div>

          <div className="form-field">
            <label>Date*</label>
            <input type="date" name="date" value={form.date} onChange={handleChange} required />
          </div>

          <div className="form-field">
            <label>Contact*</label>
            <input name="contact" value={form.contact} onChange={handleChange} required />
          </div>

          <button className="button-primary" type="submit">Submit</button>
        </form>

        {msg && <p className={'status-text ' + (msg.startsWith('Error') ? 'error' : 'success')}>{msg}</p>}
      </section>

      <section className="section-card">
        <h2 style={{ marginTop: 0 }}>All Items</h2>
        {loading && <p>Loading...</p>}
        {!loading && items.length === 0 && <p>No items yet.</p>}

        {items.map((item) => (
          <div key={item._id} className="list-card">
            <span className="list-badge">{item.type}</span>
            <h3 style={{ margin: '6px 0' }}>{item.title}</h3>
            {item.description && <p>{item.description}</p>}
            {item.location && <p><strong>Location:</strong> {item.location}</p>}
            <p><strong>Date:</strong> {item.date} &nbsp; <strong>Contact:</strong> {item.contact}</p>
            {item.postedBy && <p><strong>Posted by:</strong> {item.postedBy}</p>}

            {isAdmin && (
              <button
                onClick={() => handleDelete(item._id)}
                className="nav-logout-btn"
                style={{ marginTop: 8 }}
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}

export default LostFound;