// frontend/src/pages/Stationery.jsx

const shops = [
  {
    name: 'Campus Stationery',
    location: 'Opposite BracU main gate',
    hours: '9:00 AM – 9:00 PM',
    contact: '01700-000001',
  },
  {
    name: 'Student Book & Stationery',
    location: 'Beside bus stand near campus',
    hours: '10:00 AM – 8:00 PM',
    contact: '01800-000002',
  },
  {
    name: 'University Stationers',
    location: 'Road 1, near north gate',
    hours: '9:30 AM – 9:30 PM',
    contact: '01700-000003',
  },
  {
    name: 'BRAC Print & Stationery',
    location: 'Opposite cafeteria side gate',
    hours: '9:00 AM – 8:00 PM',
    contact: '01700-000004',
  },
  {
    name: 'Student Corner',
    location: 'Beside main bus stand',
    hours: '10:00 AM – 9:00 PM',
    contact: '01700-000005',
  },
  {
    name: 'Campus Copy & Print',
    location: 'Ground floor, nearby shopping complex',
    hours: '8:30 AM – 9:30 PM',
    contact: '01700-000006',
  },
  {
    name: 'Book World',
    location: '2nd floor, small mall near campus',
    hours: '10:00 AM – 9:00 PM',
    contact: '01700-000007',
  },
  {
    name: 'Art & Stationery House',
    location: 'Corner shop near north side',
    hours: '11:00 AM – 8:00 PM',
    contact: '01700-000008',
  },
];

function Stationery() {
  return (
    <div className="page">
      <h1 className="page-title">Near Stationery</h1>
      <p className="page-subtitle">
        Nearby stationery shops around Brac University (sample data).
      </p>

      <section className="section-card">
        <div className="stationery-grid">
          {shops.map((shop) => (
            <div key={shop.name} className="stationery-card">
              <h3 className="stationery-card-name">{shop.name}</h3>
              <p className="stationery-card-location">{shop.location}</p>
              <p className="stationery-card-meta">Hours: {shop.hours}</p>
              <p className="stationery-card-meta">Contact: {shop.contact}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Stationery;