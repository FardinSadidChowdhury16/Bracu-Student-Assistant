// frontend/src/pages/BloodBank.jsx

import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { API_BASE, ADMIN_SECRET } from '../lib/apiConfig.js';

function BloodBank() {
  const { isAdmin, user } = useAuth();

  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');

  const [form, setForm] = useState({
    name: '',
    bloodGroup: 'A+',
    phone: '',
    location: '',
    lastDonated: '',
    notes: '',
  });

  const fetchDonors = async () => {
    setLoading(true);
    const res = await fetch(`${API_BASE}/api/blood-donors`);
    const data = await res.json();
    setDonors(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchDonors();
  }, []);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');

    const payload = { ...form, postedBy: user?.name || 'Anonymous' };

    const res = await fetch(`${API_BASE}/api/blood-donors`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setMsg('Error: ' + (data.error || 'Failed to add donor'));
      return;
    }

    setDonors((prev) => [data, ...prev]);
    setMsg('Donor added successfully.');
    setForm({ name: '', bloodGroup: 'A+', phone: '', location: '', lastDonated: '', notes: '' });
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this donor?')) return;

    const res = await fetch(`${API_BASE}/api/blood-donors/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-secret': ADMIN_SECRET },
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      alert('Delete failed: ' + (data.error || 'Failed'));
      return;
    }

    setDonors((prev) => prev.filter((d) => d._id !== id));
  };

  return (
    <div className="page">
      <h1 className="page-title">Blood Bank</h1>
      <p className="page-subtitle">Register blood donors and find donors quickly.</p>

      <section className="form-card">
        <h2 style={{ marginTop: 0 }}>Register as Donor</h2>

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-field">
            <label>Name*</label>
            <input name="name" value={form.name} onChange={handleChange} required />
          </div>

          <div className="form-field">
            <label>Blood Group*</label>
            <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange}>
              <option>A+</option><option>A-</option>
              <option>B+</option><option>B-</option>
              <option>O+</option><option>O-</option>
              <option>AB+</option><option>AB-</option>
            </select>
          </div>

          <div className="form-field">
            <label>Phone*</label>
            <input name="phone" value={form.phone} onChange={handleChange} required />
          </div>

          <div className="form-field">
            <label>Location</label>
            <input name="location" value={form.location} onChange={handleChange} placeholder="Area, city" />
          </div>

          <div className="form-field">
            <label>Last Donated</label>
            <input type="date" name="lastDonated" value={form.lastDonated} onChange={handleChange} />
          </div>

          <div className="form-field">
            <label>Notes</label>
            <textarea name="notes" value={form.notes} onChange={handleChange} />
          </div>

          <button className="button-primary" type="submit">Save Donor</button>
        </form>

        {msg && <p className={'status-text ' + (msg.startsWith('Error') ? 'error' : 'success')}>{msg}</p>}
      </section>

      <section className="section-card">
        <h2 style={{ marginTop: 0 }}>Registered Donors</h2>
        {loading && <p>Loading...</p>}
        {!loading && donors.length === 0 && <p>No donors yet.</p>}

        <div className="medical-grid">
          {donors.map((d) => (
            <div key={d._id} className="medical-card">
              <h3 className="medical-card-name">{d.name}</h3>
              <p className="medical-card-type">Blood Group: {d.bloodGroup}</p>
              <p className="medical-card-line"><strong>Phone:</strong> {d.phone}</p>
              {d.location && <p className="medical-card-line"><strong>Location:</strong> {d.location}</p>}
              {d.lastDonated && <p className="medical-card-line"><strong>Last Donated:</strong> {d.lastDonated}</p>}
              {d.notes && <p className="medical-card-line"><strong>Notes:</strong> {d.notes}</p>}
              {d.postedBy && <p className="medical-card-line"><strong>Posted by:</strong> {d.postedBy}</p>}

              {isAdmin && (
                <button className="nav-logout-btn" style={{ marginTop: 8 }} onClick={() => handleDelete(d._id)}>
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

export default BloodBank;