// frontend/src/pages/JobBoard.jsx

import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { API_BASE, ADMIN_SECRET } from '../lib/apiConfig.js';

function JobBoard() {
  const { isAdmin, user } = useAuth();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');

  const [form, setForm] = useState({
    title: '',
    company: '',
    location: '',
    type: '',
    link: '',
    contact: '',
    description: '',
  });

  const fetchJobs = async () => {
    setLoading(true);
    const res = await fetch(`${API_BASE}/api/jobs`);
    const data = await res.json();
    setJobs(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');

    const payload = { ...form, postedBy: user?.name || 'Anonymous' };

    const res = await fetch(`${API_BASE}/api/jobs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setMsg('Error: ' + (data.error || 'Failed to post job'));
      return;
    }

    setJobs((prev) => [data, ...prev]);
    setMsg('Job posted successfully.');
    setForm({ title: '', company: '', location: '', type: '', link: '', contact: '', description: '' });
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this job post?')) return;

    const res = await fetch(`${API_BASE}/api/jobs/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-secret': ADMIN_SECRET },
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      alert('Delete failed: ' + (data.error || 'Failed'));
      return;
    }

    setJobs((prev) => prev.filter((j) => j._id !== id));
  };

  return (
    <div className="page">
      <h1 className="page-title">Job Board</h1>
      <p className="page-subtitle">Post and view internship/job opportunities for BRACU students.</p>

      <section className="form-card">
        <h2 style={{ marginTop: 0 }}>Post a Job</h2>

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-field"><label>Title*</label><input name="title" value={form.title} onChange={handleChange} required /></div>
          <div className="form-field"><label>Company*</label><input name="company" value={form.company} onChange={handleChange} required /></div>
          <div className="form-field"><label>Location</label><input name="location" value={form.location} onChange={handleChange} placeholder="City / Remote" /></div>

          <div className="form-field">
            <label>Type</label>
            <select name="type" value={form.type} onChange={handleChange}>
              <option value="">Select type</option>
              <option value="Internship">Internship</option>
              <option value="Part-time">Part-time</option>
              <option value="Full-time">Full-time</option>
              <option value="Remote">Remote</option>
            </select>
          </div>

          <div className="form-field"><label>Application Link</label><input name="link" value={form.link} onChange={handleChange} placeholder="https://..." /></div>
          <div className="form-field"><label>Contact</label><input name="contact" value={form.contact} onChange={handleChange} placeholder="email / phone" /></div>
          <div className="form-field"><label>Description</label><textarea name="description" value={form.description} onChange={handleChange} /></div>

          <button className="button-primary" type="submit">Post Job</button>
        </form>

        {msg && <p className={'status-text ' + (msg.startsWith('Error') ? 'error' : 'success')}>{msg}</p>}
      </section>

      <section className="section-card">
        <h2 style={{ marginTop: 0 }}>Job Listings</h2>
        {loading && <p>Loading...</p>}
        {!loading && jobs.length === 0 && <p>No jobs posted yet.</p>}

        <div className="lab-grid">
          {jobs.map((j) => (
            <div key={j._id} className="lab-card">
              <h3 className="lab-card-title">{j.title}</h3>
              <div className="lab-card-meta">
                <span>Company: {j.company}</span>
                {j.type && <span>Type: {j.type}</span>}
                {j.location && <span>Location: {j.location}</span>}
              </div>
              {j.link && (
                <p className="lab-card-desc">
                  Apply: <a href={j.link} target="_blank" rel="noopener noreferrer">{j.link}</a>
                </p>
              )}
              {j.contact && <p className="lab-card-desc"><strong>Contact:</strong> {j.contact}</p>}
              {j.description && <p className="lab-card-desc">{j.description}</p>}
              {j.postedBy && <p className="lab-card-desc"><strong>Posted by:</strong> {j.postedBy}</p>}

              {isAdmin && (
                <button className="nav-logout-btn" style={{ marginTop: 8 }} onClick={() => handleDelete(j._id)}>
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

export default JobBoard;