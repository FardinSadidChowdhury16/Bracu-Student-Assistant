import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { API_BASE, ADMIN_SECRET } from '../lib/apiConfig.js';

function LabMarket() {
  const { isAdmin, user } = useAuth();
  const [items, setItems] = useState([]);
  const [msg, setMsg] = useState('');
  const [form, setForm] = useState({
    title: '',
    courseCode: '',
    category: '',
    price: '',
    condition: '',
    contact: '',
    description: '',
  });

  const fetchItems = async () => {
    const res = await fetch(`${API_BASE}/api/lab-items`);
    const data = await res.json();
    setItems(data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');

    const payload = { ...form, postedBy: user?.name || 'Anonymous' };

    const res = await fetch(`${API_BASE}/api/lab-items`, {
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
    setMsg('Lab item submitted successfully.');
    setForm({ title: '', courseCode: '', category: '', price: '', condition: '', contact: '', description: '' });
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this listing?')) return;

    const res = await fetch(`${API_BASE}/api/lab-items/${id}`, {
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
      <h1 className="page-title">Lab Project Buy &amp; Sell</h1>
      <p className="page-subtitle">Buy/sell lab items and books for BRACU courses.</p>

      <section className="form-card">
        <h2 style={{ marginTop: 0 }}>Create Listing</h2>

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-field"><label>Title*</label><input name="title" value={form.title} onChange={handleChange} required /></div>
          <div className="form-field"><label>Course Code</label><input name="courseCode" value={form.courseCode} onChange={handleChange} placeholder="CSE220" /></div>
          <div className="form-field">
            <label>Category</label>
            <select name="category" value={form.category} onChange={handleChange}>
              <option value="">Select category</option>
              <option value="Electronics">Electronics</option>
              <option value="Component">Component</option>
              <option value="Book">Book</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="form-field"><label>Price (৳)</label><input type="number" min="0" name="price" value={form.price} onChange={handleChange} /></div>
          <div className="form-field">
            <label>Condition</label>
            <select name="condition" value={form.condition} onChange={handleChange}>
              <option value="">Select condition</option>
              <option value="New">New</option>
              <option value="Used - Good">Used - Good</option>
              <option value="Used - OK">Used - OK</option>
            </select>
          </div>
          <div className="form-field"><label>Contact*</label><input name="contact" value={form.contact} onChange={handleChange} required /></div>
          <div className="form-field"><label>Description</label><textarea name="description" value={form.description} onChange={handleChange} /></div>

          <button className="button-primary" type="submit">Submit Listing</button>
        </form>

        {msg && <p className={'status-text ' + (msg.startsWith('Error') ? 'error' : 'success')}>{msg}</p>}
      </section>

      <section className="section-card">
        <h2 style={{ marginTop: 0 }}>Listings</h2>
        {items.length === 0 && <p>No lab items yet.</p>}

        <div className="lab-grid">
          {items.map((item) => (
            <div key={item._id} className="lab-card">
              <h3 className="lab-card-title">{item.title}</h3>

              <div className="lab-card-meta">
                {item.courseCode && <span>Course: {item.courseCode}</span>}
                {item.category && <span>Category: {item.category}</span>}
              </div>

              {item.price !== undefined && item.price !== null && (
                <p className="lab-card-price">৳{item.price}</p>
              )}
              {item.condition && <p className="lab-card-cond">Condition: {item.condition}</p>}
              <p className="lab-card-contact">Contact: {item.contact}</p>
              {item.description && <p className="lab-card-desc">{item.description}</p>}
              {item.postedBy && <p className="lab-card-desc"><strong>Posted by:</strong> {item.postedBy}</p>}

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
        </div>
      </section>
    </div>
  );
}

export default LabMarket;