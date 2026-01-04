import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { API_BASE, ADMIN_SECRET } from '../lib/apiConfig.js';

function Events() {
  const { isAdmin } = useAuth();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');

  const [form, setForm] = useState({
    name: '',
    date: '',
    time: '',
    location: '',
    description: '',
  });

  const fetchEvents = async () => {
    setLoading(true);
    const res = await fetch(`${API_BASE}/api/events`);
    const data = await res.json();
    setEvents(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');

    if (!isAdmin) {
      setMsg('Error: Only admin can post events.');
      return;
    }

    const res = await fetch(`${API_BASE}/api/events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-secret': ADMIN_SECRET,
      },
      body: JSON.stringify(form),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setMsg('Error: ' + (data.error || 'Failed to create event'));
      return;
    }

    setMsg('Event created successfully.');
    setForm({ name: '', date: '', time: '', location: '', description: '' });
    await fetchEvents();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this event?')) return;

    const res = await fetch(`${API_BASE}/api/events/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-secret': ADMIN_SECRET },
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      alert('Delete failed: ' + (data.error || `HTTP ${res.status}`));
      return;
    }

    setEvents((prev) => prev.filter((e) => e._id !== id));
  };

  return (
    <div className="page">
      <h1 className="page-title">Events Update</h1>
      <p className="page-subtitle">Users can view events. Admin can create and delete events.</p>

      {isAdmin && (
        <section className="form-card">
          <h2 style={{ marginTop: 0 }}>Create Event (Admin)</h2>
          <form onSubmit={handleSubmit} className="form-grid">
            <div className="form-field">
              <label>Event Name*</label>
              <input name="name" value={form.name} onChange={handleChange} required />
            </div>
            <div className="form-field">
              <label>Date*</label>
              <input type="date" name="date" value={form.date} onChange={handleChange} required />
            </div>
            <div className="form-field">
              <label>Time</label>
              <input type="time" name="time" value={form.time} onChange={handleChange} />
            </div>
            <div className="form-field">
              <label>Location</label>
              <input name="location" value={form.location} onChange={handleChange} />
            </div>
            <div className="form-field">
              <label>Description</label>
              <textarea name="description" value={form.description} onChange={handleChange} />
            </div>
            <button className="button-primary" type="submit">Publish Event</button>
          </form>

          {msg && <p className={'status-text ' + (msg.startsWith('Error') ? 'error' : 'success')}>{msg}</p>}
        </section>
      )}

      <section className="section-card">
        <h2 style={{ marginTop: 0 }}>Upcoming Events</h2>
        {loading && <p>Loading...</p>}
        {!loading && events.length === 0 && <p>No events yet.</p>}

        <div className="lab-grid">
          {events.map((ev) => (
            <div key={ev._id} className="lab-card">
              <h3 className="lab-card-title">{ev.name}</h3>
              <div className="lab-card-meta">
                <span>Date: {ev.date}</span>
                {ev.time && <span>Time: {ev.time}</span>}
              </div>
              {ev.location && <p className="lab-card-desc"><strong>Location:</strong> {ev.location}</p>}
              {ev.description && <p className="lab-card-desc">{ev.description}</p>}

              {isAdmin && (
                <button className="nav-logout-btn" style={{ marginTop: 8 }} onClick={() => handleDelete(ev._id)}>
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

export default Events;