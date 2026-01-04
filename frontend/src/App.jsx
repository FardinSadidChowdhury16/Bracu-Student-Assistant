import { Routes, Route, Link, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';

import Home from './pages/Home.jsx';
import CourseTree from './pages/CourseTree.jsx';
import Alumni from './pages/Alumni.jsx';
import Stationery from './pages/Stationery.jsx';
import NearRestaurant from './pages/NearRestaurant.jsx';
import MedicalCenterInfo from './pages/MedicalCenterInfo.jsx';

import BloodBank from './pages/BloodBank.jsx';
import JobBoard from './pages/JobBoard.jsx';
import LostFound from './pages/LostFound.jsx';
import RideShare from './pages/RideShare.jsx';
import LabMarket from './pages/LabMarket.jsx';

import ToLet from './pages/ToLet.jsx';
import ContactInfo from './pages/ContactInfo.jsx';
import FacultyReview from './pages/FacultyReview.jsx';
import Events from './pages/Events.jsx';
import ThesisGroup from './pages/ThesisGroup.jsx';

import Login from './pages/Login.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import Register from './pages/Register.jsx';

import './App.css';

function RequireUser({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function App() {
  const { user, logout, isAdmin } = useAuth();

  return (
    <div className="app-shell">
      <nav className="navbar">
        <div className="nav-logo">BRACU Student Assistant</div>

        <div className="nav-links">
          {user && (
            <>
              <Link className="nav-link" to="/">Home</Link>
              <Link className="nav-link" to="/course-tree">Course Tree</Link>
              <Link className="nav-link" to="/alumni">Alumni</Link>
              <Link className="nav-link" to="/stationery">Stationery</Link>
              <Link className="nav-link" to="/restaurants">Restaurants</Link>
              <Link className="nav-link" to="/medical-centers">Medical</Link>

              <Link className="nav-link" to="/blood-bank">Blood Bank</Link>
              <Link className="nav-link" to="/jobs">Job Board</Link>
              <Link className="nav-link" to="/tolet">To-Let</Link>
              <Link className="nav-link" to="/contact-info">Contact Info</Link>
              <Link className="nav-link" to="/faculty-review">Faculty Review</Link>
              <Link className="nav-link" to="/events">Events</Link>
              <Link className="nav-link" to="/thesis-group">Thesis Group</Link>

              <Link className="nav-link" to="/lost-found">Lost &amp; Found</Link>
              <Link className="nav-link" to="/ride-share">Ride Share</Link>
              <Link className="nav-link" to="/lab-market">Lab Market</Link>
            </>
          )}
        </div>

        <div className="nav-auth">
          {user ? (
            <>
              <span className="nav-user">
                {isAdmin && <span className="nav-role-badge">ADMIN</span>}
                {user.name}
              </span>
              <button className="nav-logout-btn" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link className="nav-link" to="/login">User Login</Link>
              <Link className="nav-link" to="/admin-login">Admin Login</Link>
              <Link className="nav-link" to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>

      <main className="main-content">
        <Routes>
          {/* Public */}
          <Route path="/login" element={<Login />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/register" element={<Register />} />

          {/* Protected */}
          <Route path="/" element={<RequireUser><Home /></RequireUser>} />
          <Route path="/course-tree" element={<RequireUser><CourseTree /></RequireUser>} />
          <Route path="/alumni" element={<RequireUser><Alumni /></RequireUser>} />
          <Route path="/stationery" element={<RequireUser><Stationery /></RequireUser>} />
          <Route path="/restaurants" element={<RequireUser><NearRestaurant /></RequireUser>} />
          <Route path="/medical-centers" element={<RequireUser><MedicalCenterInfo /></RequireUser>} />

          <Route path="/blood-bank" element={<RequireUser><BloodBank /></RequireUser>} />
          <Route path="/jobs" element={<RequireUser><JobBoard /></RequireUser>} />
          <Route path="/tolet" element={<RequireUser><ToLet /></RequireUser>} />
          <Route path="/contact-info" element={<RequireUser><ContactInfo /></RequireUser>} />
          <Route path="/faculty-review" element={<RequireUser><FacultyReview /></RequireUser>} />
          <Route path="/events" element={<RequireUser><Events /></RequireUser>} />
          <Route path="/thesis-group" element={<RequireUser><ThesisGroup /></RequireUser>} />

          <Route path="/lost-found" element={<RequireUser><LostFound /></RequireUser>} />
          <Route path="/ride-share" element={<RequireUser><RideShare /></RequireUser>} />
          <Route path="/lab-market" element={<RequireUser><LabMarket /></RequireUser>} />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;