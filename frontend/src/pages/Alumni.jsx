// frontend/src/pages/Alumni.jsx
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { API_BASE, ADMIN_SECRET } from "../lib/apiConfig"; // <-- your existing file

function Alumni() {
  const { user, isAdmin } = useAuth();

  const [alumni, setAlumni] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    department: "",
    batch: "",
    position: "",
    email: "",
    phone: "",
    linkedin: "",
  });

  const [status, setStatus] = useState({ type: "", text: "" }); // type: 'error' | 'success' | ''
  const [submitting, setSubmitting] = useState(false);

  const showError = (text) => setStatus({ type: "error", text });
  const showSuccess = (text) => setStatus({ type: "success", text });
  const clearStatus = () => setStatus({ type: "", text: "" });

  const fetchAlumni = async () => {
    setLoading(true);
    clearStatus();

    try {
      const res = await fetch(`${API_BASE}/api/alumni`);
      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.error || `Failed to fetch alumni (${res.status})`);
      }

      setAlumni(Array.isArray(data) ? data : []);
    } catch (e) {
      showError(e?.message || "Failed to fetch alumni");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlumni();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    clearStatus();

    const payload = {
      ...form,
      name: form.name.trim(),
      department: form.department.trim(),
      batch: form.batch.trim(),
      position: form.position.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      linkedin: form.linkedin.trim(),
      postedBy: user?.name || user?.email || "Admin",
    };

    if (!payload.name) {
      showError("Name is required.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/api/alumni`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-secret": ADMIN_SECRET, // <-- REQUIRED by your backend requireAdmin()
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.error || `Failed to add alumni (${res.status})`);
      }

      showSuccess("Alumni added successfully.");

      setForm({
        name: "",
        department: "",
        batch: "",
        position: "",
        email: "",
        phone: "",
        linkedin: "",
      });

      // Refresh list (keeps correct ordering from backend)
      await fetchAlumni();
    } catch (e2) {
      showError(e2?.message || "Failed to add alumni");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    clearStatus();

    try {
      const res = await fetch(`${API_BASE}/api/alumni/${id}`, {
        method: "DELETE",
        headers: {
          "x-admin-secret": ADMIN_SECRET, // <-- REQUIRED by your backend requireAdmin()
        },
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.error || `Failed to delete alumni (${res.status})`);
      }

      setAlumni((prev) => prev.filter((a) => a._id !== id));
      showSuccess("Deleted successfully.");
    } catch (e) {
      showError(e?.message || "Failed to delete alumni");
    }
  };

  return (
    <div className="page">
      <h1 className="page-title">Alumni</h1>
      <p className="page-subtitle">
        View alumni directory. {isAdmin ? "Admins can add & delete alumni." : ""}
      </p>

      {isAdmin && (
        <section className="form-card">
          <h2 style={{ marginTop: 0 }}>Add Alumni</h2>

          <form onSubmit={handleAdd} className="form-grid">
            <div className="form-field">
              <label>Name*</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Department</label>
              <input
                name="department"
                value={form.department}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label>Batch</label>
              <input
                name="batch"
                value={form.batch}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label>Position</label>
              <input
                name="position"
                value={form.position}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label>Phone</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label>LinkedIn</label>
              <input
                name="linkedin"
                value={form.linkedin}
                onChange={handleChange}
              />
            </div>

            <button className="button-primary" type="submit" disabled={submitting}>
              {submitting ? "Saving..." : "Add Alumni"}
            </button>
          </form>

          {status.text && (
            <p className={`status-text ${status.type}`}>{status.text}</p>
          )}
        </section>
      )}

      <section className="section-card">
        <h2 style={{ marginTop: 0 }}>Alumni List</h2>

        {loading && <p className="page-subtitle">Loading...</p>}

        {!loading && status.type === "error" && (
          <p className="status-text error">{status.text}</p>
        )}

        {!loading && status.type !== "error" && alumni.length === 0 && (
          <p className="page-subtitle">No alumni found.</p>
        )}

        {!loading &&
          alumni.map((a) => (
            <div key={a._id} className="alumni-card">
              <div className="alumni-card-name">{a.name}</div>

              {a.department && (
                <div className="alumni-card-line">Department: {a.department}</div>
              )}
              {a.batch && <div className="alumni-card-line">Batch: {a.batch}</div>}
              {a.position && (
                <div className="alumni-card-line">Position: {a.position}</div>
              )}
              {a.email && <div className="alumni-card-line">Email: {a.email}</div>}
              {a.phone && <div className="alumni-card-line">Phone: {a.phone}</div>}
              {a.linkedin && (
                <div className="alumni-card-line">LinkedIn: {a.linkedin}</div>
              )}

              {isAdmin && (
                <div style={{ marginTop: 10 }}>
                  <button
                    type="button"
                    className="nav-logout-btn"
                    onClick={() => handleDelete(a._id)}
                    title="Delete alumni"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
      </section>
    </div>
  );
}

export default Alumni;