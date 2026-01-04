// frontend/src/pages/RideShare.jsx
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { API_BASE, ADMIN_SECRET } from '../lib/apiConfig.js';

function RideShare() {
  const { isAdmin, user } = useAuth();

  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');
  const [form, setForm] = useState({
    from: '',
    to: '',
    date: '',
    time: '',
    seats: '',
    contact: '',
    notes: '',
  });

  const fetchRides = async () => {
    setLoading(true);
    const res = await fetch(`${API_BASE}/api/rides`);
    const data = await res.json();
    setRides(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchRides();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');

    const payload = {
      ...form,
      postedBy: user?.name || 'Anonymous',
    };

    const res = await fetch(`${API_BASE}/api/rides`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      setMsg('Error: ' + (data.error || `HTTP ${res.status}`));
      return;
    }

    setRides((prev) => [data, ...prev]);
    setMsg('Ride offer submitted successfully.');

    setForm({
      from: '',
      to: '',
      date: '',
      time: '',
      seats: '',
      contact: '',
      notes: '',
    });
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this ride?')) return;

    const res = await fetch(`${API_BASE}/api/rides/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-secret': ADMIN_SECRET },
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      alert('Delete failed: ' + (data.error || `HTTP ${res.status}`));
      return;
    }

    setRides((prev) => prev.filter((r) => r._id !== id));
  };

  return (
    <div className="page">
      <h1 className="page-title">Ride Share</h1>
      <p className="page-subtitle">Offer or search rides with other BRACU students.</p>

      <section className="form-card">
        <h2 style={{ marginTop: 0 }}>Create a Ride Offer</h2>

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-field">
            <label>From*</label>
            <input name="from" value={form.from} onChange={handleChange} required />
          </div>

          <div className="form-field">
            <label>To*</label>
            <input name="to" value={form.to} onChange={handleChange} required />
          </div>

          <div className="form-field">
            <label>Date*</label>
            <input type="date" name="date" value={form.date} onChange={handleChange} required />
          </div>

          <div className="form-field">
            <label>Time*</label>
            <input type="time" name="time" value={form.time} onChange={handleChange} required />
          </div>

          <div className="form-field">
            <label>Seats*</label>
            <input type="number" min="1" name="seats" value={form.seats} onChange={handleChange} required />
          </div>

          <div className="form-field">
            <label>Contact*</label>
            <input name="contact" value={form.contact} onChange={handleChange} required />
          </div>

          <div className="form-field">
            <label>Notes</label>
            <textarea name="notes" value={form.notes} onChange={handleChange} />
          </div>

          <button className="button-primary" type="submit">
            Submit Ride Offer
          </button>
        </form>

        {msg && (
          <p className={'status-text ' + (msg.startsWith('Error') ? 'error' : 'success')}>
            {msg}
          </p>
        )}
      </section>

      <section className="section-card">
        <h2 style={{ marginTop: 0 }}>Available Rides</h2>

        {loading && <p>Loading...</p>}
        {!loading && rides.length === 0 && <p>No rides yet.</p>}

        {rides.map((r) => (
          <div key={r._id} className="list-card">
            <h3 style={{ margin: '6px 0' }}>
              {r.from} → {r.to}
            </h3>
            <p>
              <strong>Date:</strong> {r.date} &nbsp; <strong>Time:</strong> {r.time}
            </p>
            <p>
              <strong>Seats:</strong> {r.seats} &nbsp; <strong>Contact:</strong> {r.contact}
            </p>
            {r.notes && (
              <p>
                <strong>Notes:</strong> {r.notes}
              </p>
            )}
            {r.postedBy && (
              <p>
                <strong>Posted by:</strong> {r.postedBy}
              </p>
            )}

            {isAdmin && (
              <button
                className="nav-logout-btn"
                style={{ marginTop: 8 }}
                onClick={() => handleDelete(r._id)}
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

export default RideShare;