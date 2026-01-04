function ContactInfo() {
  const contacts = [
    { title: 'Main Reception', phone: '+880-2-xxxxxxx', email: 'info@bracu.ac.bd' },
    { title: 'Registrar Office', phone: '+880-2-xxxxxxx', email: 'registrar@bracu.ac.bd' },
    { title: 'CSE Department Office', phone: '+880-2-xxxxxxx', email: 'cse@bracu.ac.bd' },
    { title: 'Accounts Office', phone: '+880-2-xxxxxxx', email: 'accounts@bracu.ac.bd' },
    { title: 'Library', phone: '+880-2-xxxxxxx', email: 'library@bracu.ac.bd' },
    { title: 'IT Helpdesk', phone: '+880-2-xxxxxxx', email: 'ithelp@bracu.ac.bd' },
    { title: 'Student Affairs', phone: '+880-2-xxxxxxx', email: 'studentaffairs@bracu.ac.bd' },
    { title: 'Security', phone: '+880-2-xxxxxxx', email: '' },
  ];

  return (
    <div className="page">
      <h1 className="page-title">University Contact Info</h1>
      <p className="page-subtitle">Important BRAC University contact information (sample data).</p>

      <section className="section-card">
        <div className="medical-grid">
          {contacts.map((c) => (
            <div key={c.title} className="medical-card">
              <h3 className="medical-card-name">{c.title}</h3>
              {c.phone && <p className="medical-card-line"><strong>Phone:</strong> {c.phone}</p>}
              {c.email && <p className="medical-card-line"><strong>Email:</strong> {c.email}</p>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ContactInfo;