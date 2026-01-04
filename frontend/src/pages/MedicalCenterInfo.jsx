// frontend/src/pages/MedicalCenterInfo.jsx

const centers = [
  {
    name: 'BRACU Medical Center',
    type: 'On‑campus Clinic',
    location: 'Inside BRAC University campus',
    hours: '9:00 AM – 5:00 PM (Sun–Thu)',
    contact: '01700-200001',
  },
  {
    name: 'City Diagnostic Centre',
    type: 'Diagnostic & Pathology',
    location: 'Road 1, 5 min walk from campus',
    hours: '8:00 AM – 10:00 PM',
    contact: '01700-200002',
  },
  {
    name: 'Student Health Clinic',
    type: 'General Clinic',
    location: 'Near bus stand, ground floor building',
    hours: '9:30 AM – 8:00 PM',
    contact: '01700-200003',
  },
  {
    name: 'Hope Hospital',
    type: 'Hospital & Emergency',
    location: 'Main road near campus area',
    hours: '24/7',
    contact: '01700-200004',
  },
  {
    name: 'Care Physiotherapy Center',
    type: 'Physiotherapy',
    location: 'Lane behind north gate',
    hours: '10:00 AM – 8:00 PM',
    contact: '01700-200005',
  },
  {
    name: 'Mental Health Support Center',
    type: 'Counselling & Mental Health',
    location: 'Near BRACU area (sample location)',
    hours: '10:00 AM – 6:00 PM',
    contact: '01700-200006',
  },
];

function MedicalCenterInfo() {
  return (
    <div className="page">
      <h1 className="page-title">Medical &amp; Health Centers</h1>
      <p className="page-subtitle">
        Important medical and health service locations near BRAC University (sample data).
      </p>

      <section className="section-card">
        <div className="medical-grid">
          {centers.map((c) => (
            <div key={c.name} className="medical-card">
              <h3 className="medical-card-name">{c.name}</h3>
              <p className="medical-card-type">{c.type}</p>
              <p className="medical-card-line">
                <strong>Location:</strong> {c.location}
              </p>
              <p className="medical-card-line">
                <strong>Hours:</strong> {c.hours}
              </p>
              <p className="medical-card-line">
                <strong>Contact:</strong> {c.contact}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default MedicalCenterInfo;