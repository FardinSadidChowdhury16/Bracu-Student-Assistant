import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { API_BASE, ADMIN_SECRET } from '../lib/apiConfig.js';

function ThesisGroup() {
  const { isAdmin, user } = useAuth();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');

  const [form, setForm] = useState({
    topic: '',
    requirements: '',
    contact: '',
    supervisor: '',
  });

  const fetchPosts = async () => {
    setLoading(true);
    const res = await fetch(`${API_BASE}/api/thesis-posts`);
    const data = await res.json();
    setPosts(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');

    const payload = { ...form, postedBy: user?.name || 'Anonymous' };

    const res = await fetch(`${API_BASE}/api/thesis-posts`, {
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
    setForm({ topic: '', requirements: '', contact: '', supervisor: '' });
    await fetchPosts();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this thesis post?')) return;

    const res = await fetch(`${API_BASE}/api/thesis-posts/${id}`, {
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

  return (
    <div className="page">
      <h1 className="page-title">Thesis Group Finder</h1>
      <p className="page-subtitle">Users can post to find thesis members. Admin can delete posts.</p>

      <section className="form-card">
        <h2 style={{ marginTop: 0 }}>Create Thesis Post</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-field">
            <label>Topic*</label>
            <input name="topic" value={form.topic} onChange={handleChange} required placeholder="e.g., AI in Healthcare" />
          </div>
          <div className="form-field">
            <label>Requirements*</label>
            <textarea name="requirements" value={form.requirements} onChange={handleChange} required placeholder="Skills, tools, time commitment..." />
          </div>
          <div className="form-field">
            <label>Supervisor (optional)</label>
            <input name="supervisor" value={form.supervisor} onChange={handleChange} placeholder="Supervisor name (optional)" />
          </div>
          <div className="form-field">
            <label>Contact*</label>
            <input name="contact" value={form.contact} onChange={handleChange} required placeholder="Phone/Email" />
          </div>

          <button className="button-primary" type="submit">Post</button>
        </form>

        {msg && <p className={'status-text ' + (msg.startsWith('Error') ? 'error' : 'success')}>{msg}</p>}
      </section>

      <section className="section-card">
        <h2 style={{ marginTop: 0 }}>Thesis Posts</h2>
        {loading && <p>Loading...</p>}
        {!loading && posts.length === 0 && <p>No posts yet.</p>}

        <div className="lab-grid">
          {posts.map((p) => (
            <div key={p._id} className="lab-card">
              <h3 className="lab-card-title">{p.topic}</h3>
              {p.supervisor && <p className="lab-card-desc"><strong>Supervisor:</strong> {p.supervisor}</p>}
              <p className="lab-card-desc"><strong>Requirements:</strong> {p.requirements}</p>
              <p className="lab-card-contact">Contact: {p.contact}</p>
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

export default ThesisGroup;