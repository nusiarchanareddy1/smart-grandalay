import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ transparent = false }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className={`navbar ${transparent ? 'navbar-transparent' : ''}`}>
      <Link to="/" className="navbar-brand">
        <span className="brand-icon">SG</span>
        <span className="brand-text">Smart Grandalay</span>
      </Link>
      <div className="navbar-links">
        <Link to="/about">About</Link>
        {user ? (
          <>
            <Link to={user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard'}>
              Dashboard
            </Link>
            <button className="btn btn-outline btn-sm" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login/student" className="btn btn-outline btn-sm">Student Login</Link>
            <Link to="/login/admin" className="btn btn-primary btn-sm">Admin Login</Link>
            <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
