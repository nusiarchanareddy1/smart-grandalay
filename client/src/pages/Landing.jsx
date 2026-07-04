import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Landing = () => (
  <div className="landing">
    <Navbar transparent />
    <section className="hero">
      <div className="hero-content fade-in">
        <span className="hero-badge">Your library, always within reach</span>
        <h1>Smart<br />Grandalay</h1>
        <p>
          Discover, borrow, and manage books from one calm,
          connected space built for students and librarians.
        </p>
        <div className="hero-actions">
          <Link to="/register" className="btn btn-primary btn-lg">Get Started</Link>
          <Link to="/login/student" className="btn btn-outline btn-lg">Student Login</Link>
        </div>
        <div className="hero-stats">
          <div>
            <strong>500+</strong>
            <span>Books to explore</span>
          </div>
          <div>
            <strong>24/7</strong>
            <span>Catalog access</span>
          </div>
          <div>
            <strong>Instant</strong>
            <span>Issue tracking</span>
          </div>
        </div>
      </div>
    </section>
    <section className="features-section">
      <h2>Why Smart Grandalay?</h2>
      <div className="features-grid">
        {[
          { icon: 'Search', title: 'Smart Search', desc: 'Find books by title, author, ISBN, or category instantly.' },
          { icon: 'Mobile', title: 'Responsive Design', desc: 'Access your library from any device, anywhere.' },
          { icon: 'Alerts', title: 'Notifications', desc: 'Get reminders for due dates and overdue books.' },
          { icon: 'Stats', title: 'Analytics', desc: 'Admins get real-time stats and activity insights.' }
        ].map((f) => (
          <div key={f.title} className="feature-card card">
            <span className="feature-icon">{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
    <footer className="footer">
      <p>Copyright 2026 Smart Grandalay - Smart Library Management System</p>
    </footer>
  </div>
);

export default Landing;
