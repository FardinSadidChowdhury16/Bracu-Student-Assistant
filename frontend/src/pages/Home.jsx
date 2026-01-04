// frontend/src/pages/Home.jsx

import heroImg from '../assets/hero.jpg'; // change if your filename is different

function Home() {
  return (
    <div className="page">
      <div className="home-hero-fullscreen">
        <img className="home-hero-img" src={heroImg} alt="BRAC University" />

        <div className="home-hero-overlay">
          <h1 className="home-hero-title">BRACU Student Assistant</h1>
          <p className="home-hero-text">
            One place for BRAC University students to share rides, lost &amp; found, lab items,
            blood donors, jobs, and more.
          </p>

          <div className="home-hero-card">
            <p style={{ marginTop: 0, marginBottom: 8, fontWeight: 600 }}>
              Use the navigation bar to explore different sections. You can:
            </p>
            <ul style={{ margin: 0 }}>
              <li>Post or search for lost &amp; found items</li>
              <li>Offer or find ride sharing with other students</li>
              <li>Buy and sell lab project items</li>
              <li>Find blood donors and job opportunities</li>
              <li>Check events, thesis groups, to-let and faculty reviews</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;