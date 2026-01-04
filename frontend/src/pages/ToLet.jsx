import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { API_BASE, ADMIN_SECRET } from '../lib/apiConfig.js';

function ToLet() {
  const { isAdmin, user } = useAuth();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchLocation, setSearchLocation] = useState('');

  const [form, setForm] = useState({
    title: '',
    location: '',
    rent: '',
    availableFrom: '',
    contact: '',
    description: '',
  });

  const [msg, setMsg] = useState('');

  const fetchPosts = async () => {
    setLoading(true);
    const url = searchLocation.trim()
      ? `${API_BASE}/api/tolet?location=${encodeURIComponent(searchLocation.trim())}`
      : `${API_BASE}/api/tolet`;

    const res = await fetch(url);
    const data = await res.json();
    setPosts(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');

    const payload = {
      ...form,
      postedBy: user?.name || 'Anonymous',
    };

    const res = await fetch(`${API_BASE}/api/tolet`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setMsg('Error: ' + (data.error || 'Failed to post'));
      return;
    }

    setMsg('Posted successfully.');
    setForm({ title: '', location: '', rent: '', availableFrom: '', contact: '', description: '' });
    await fetchPosts();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this to-let post?')) return;

    const res = await fetch(`${API_BASE}/api/tolet/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-secret': ADMIN_SECRET },
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      alert('Delete failed: ' + (data.error || `HTTP ${res.status}`));
      return;
    }

    setPosts((prev) => prev.filter((p) => p._id !== id));
  };

  const title = useMemo(() => 'To-Let (BRACU Students)', []);

  return (
    <div className="page">
      <h1 className="page-title">{title}</h1>
      <p className="page-subtitle">
        Post to-let offers and search by location. Admin can delete any post.
      </p>

      <section className="form-card">
        <h2 style={{ marginTop: 0 }}>Search</h2>
        <div className="form-grid">
          <div className="form-field">
            <label>Location (search)</label>
            <input
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
              placeholder="e.g., Uttara, Badda..."
            />
          </div>
          <button className="button-primary" type="button" onClick={fetchPosts}>
            Search
          </button>
        </div>
      </section>

      <section className="form-card">
        <h2 style={{ marginTop: 0 }}>Create To-Let Post</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-field">
            <label>Title*</label>
            <input name="title" value={form.title} onChange={handleChange} required placeholder="e.g., 1 room for rent" />
          </div>
          <div className="form-field">
            <label>Location*</label>
            <input name="location" value={form.location} onChange={handleChange} required placeholder="e.g., Badda" />
          </div>
          <div className="form-field">
            <label>Rent (৳)</label>
            <input type="number" min="0" name="rent" value={form.rent} onChange={handleChange} placeholder="e.g., 8000" />
          </div>
          <div className="form-field">
            <label>Available From</label>
            <input type="date" name="availableFrom" value={form.availableFrom} onChange={handleChange} />
          </div>
          <div className="form-field">
            <label>Contact*</label>
            <input name="contact" value={form.contact} onChange={handleChange} required placeholder="phone/email" />
          </div>
          <div className="form-field">
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} />
          </div>

          <button className="button-primary" type="submit">Submit</button>
        </form>

        {msg && <p className={'status-text ' + (msg.startsWith('Error') ? 'error' : 'success')}>{msg}</p>}
      </section>

      <section className="section-card">
        <h2 style={{ marginTop: 0 }}>Posts</h2>
        {loading && <p>Loading...</p>}
        {!loading && posts.length === 0 && <p>No posts yet.</p>}

        <div className="lab-grid">
          {posts.map((p) => (
            <div key={p._id} className="lab-card">
              <h3 className="lab-card-title">{p.title}</h3>
              <div className="lab-card-meta">
                <span>Location: {p.location}</span>
                {p.rent !== undefined && p.rent !== null && <span>Rent: ৳{p.rent}</span>}
              </div>
              {p.availableFrom && <p className="lab-card-desc"><strong>Available:</strong> {p.availableFrom}</p>}
              <p className="lab-card-contact">Contact: {p.contact}</p>
              {p.description && <p className="lab-card-desc">{p.description}</p>}
              {p.postedBy && <p className="lab-card-desc"><strong>Posted by:</strong> {p.postedBy}</p>}

              {isAdmin && (
                <button className="nav-logout-btn" style={{ marginTop: 8 }} onClick={() => handleDelete(p._id)}>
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

export default ToLet;