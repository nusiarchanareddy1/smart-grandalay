import Navbar from '../components/Navbar';

const About = () => (
  <div className="public-page">
    <Navbar />
    <div className="page-container fade-in">
      <h1>About Smart Grandalay</h1>
      <div className="about-content card">
        <p>
          <strong>Smart Grandalay</strong> is a production-ready Smart Library Management System
          built for hackathons and real-world deployment. It replaces manual library operations
          with a fully digital, automated workflow.
        </p>
        <h3>For Students</h3>
        <ul>
          <li>Register and login securely with JWT authentication</li>
          <li>Search and browse the complete book catalog</li>
          <li>Borrow and return books with automatic due date tracking</li>
          <li>View borrow history and receive notifications</li>
        </ul>
        <h3>For Librarians (Admins)</h3>
        <ul>
          <li>Manage the complete book inventory (add, edit, delete)</li>
          <li>Auto-fill book details via Google Books API using ISBN</li>
          <li>Monitor dashboard statistics and recent activities</li>
          <li>Track issued, returned, and overdue books</li>
        </ul>
        <h3>Tech Stack</h3>
        <div className="tech-tags">
          {['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Axios', 'Vercel', 'Render'].map((t) => (
            <span key={t} className="tech-tag">{t}</span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default About;
