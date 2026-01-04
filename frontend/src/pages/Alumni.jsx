// frontend/src/pages/Alumni.jsx

function Alumni() {
  const alumniList = [
    // ... your same array ...
  ];

  return (
    <div className="page">
      <h1 className="page-title">Alumni Information</h1>
      <p className="page-subtitle">
        Sample alumni contacts (you can replace these with real BRACU alumni later).
      </p>

      <div className="cards-grid">
        {alumniList.map((alumni, index) => (
          <div key={index} className="card">
            <h3 className="card-title">{alumni.name}</h3>
            <p className="card-meta">{alumni.batch}</p>
            <p>{alumni.position}</p>
            <p>Email: {alumni.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Alumni;