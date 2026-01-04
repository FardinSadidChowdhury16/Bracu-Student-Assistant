import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { API_BASE, ADMIN_SECRET } from '../lib/apiConfig.js';

function FacultyReview() {
  const { isAdmin, user } = useAuth();

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterCourse, setFilterCourse] = useState('');

  const [form, setForm] = useState({
    courseCode: '',
    facultyName: '',
    rating: '5',
    comment: '',
  });

  const [msg, setMsg] = useState('');

  const fetchReviews = async () => {
    setLoading(true);
    const url = filterCourse.trim()
      ? `${API_BASE}/api/faculty-reviews?courseCode=${encodeURIComponent(filterCourse.trim())}`
      : `${API_BASE}/api/faculty-reviews`;

    const res = await fetch(url);
    const data = await res.json();
    setReviews(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchReviews();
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

    const res = await fetch(`${API_BASE}/api/faculty-reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setMsg('Error: ' + (data.error || 'Failed to submit review'));
      return;
    }

    setMsg('Review submitted successfully.');
    setForm({ courseCode: '', facultyName: '', rating: '5', comment: '' });
    await fetchReviews();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this review?')) return;

    const res = await fetch(`${API_BASE}/api/faculty-reviews/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-secret': ADMIN_SECRET },
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      alert('Delete failed: ' + (data.error || `HTTP ${res.status}`));
      return;
    }

    setReviews((prev) => prev.filter((r) => r._id !== id));
  };

  return (
    <div className="page">
      <h1 className="page-title">Faculty Review</h1>
      <p className="page-subtitle">Course-wise reviews. Users can submit reviews; admin can delete.</p>

      <section className="form-card">
        <h2 style={{ marginTop: 0 }}>Filter by Course</h2>
        <div className="form-grid">
          <div className="form-field">
            <label>Course Code</label>
            <input value={filterCourse} onChange={(e) => setFilterCourse(e.target.value)} placeholder="e.g., CSE220" />
          </div>
          <button className="button-primary" type="button" onClick={fetchReviews}>Apply Filter</button>
        </div>
      </section>

      <section className="form-card">
        <h2 style={{ marginTop: 0 }}>Submit Review</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-field">
            <label>Course Code*</label>
            <input name="courseCode" value={form.courseCode} onChange={handleChange} required placeholder="CSE220" />
          </div>
          <div className="form-field">
            <label>Faculty Name*</label>
            <input name="facultyName" value={form.facultyName} onChange={handleChange} required placeholder="Dr. XYZ" />
          </div>
          <div className="form-field">
            <label>Rating (1-5)*</label>
            <select name="rating" value={form.rating} onChange={handleChange}>
              <option value="5">5 (Excellent)</option>
              <option value="4">4 (Good)</option>
              <option value="3">3 (Average)</option>
              <option value="2">2 (Poor)</option>
              <option value="1">1 (Bad)</option>
            </select>
          </div>
          <div className="form-field">
            <label>Comment*</label>
            <textarea name="comment" value={form.comment} onChange={handleChange} required />
          </div>

          <button className="button-primary" type="submit">Submit</button>
        </form>

        {msg && <p className={'status-text ' + (msg.startsWith('Error') ? 'error' : 'success')}>{msg}</p>}
      </section>

      <section className="section-card">
        <h2 style={{ marginTop: 0 }}>Reviews</h2>
        {loading && <p>Loading...</p>}
        {!loading && reviews.length === 0 && <p>No reviews yet.</p>}

        {reviews.map((r) => (
          <div key={r._id} className="list-card">
            <h3 style={{ margin: '6px 0' }}>
              {r.courseCode} — {r.facultyName} (Rating: {r.rating}/5)
            </h3>
            <p>{r.comment}</p>
            {r.postedBy && <p><strong>Posted by:</strong> {r.postedBy}</p>}

            {isAdmin && (
              <button className="nav-logout-btn" style={{ marginTop: 8 }} onClick={() => handleDelete(r._id)}>
                Delete
              </button>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}

export default FacultyReview;