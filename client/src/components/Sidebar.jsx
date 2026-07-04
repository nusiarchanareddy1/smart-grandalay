import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const studentLinks = [
  { to: '/student/dashboard', label: 'Dashboard', icon: 'Stats' },
  { to: '/student/books', label: 'Books', icon: 'Books' },
  { to: '/student/history', label: 'History', icon: 'Log' },
  { to: '/student/notifications', label: 'Notifications', icon: 'Alert' },
  { to: '/student/profile', label: 'Profile', icon: 'User' }
];

const adminLinks = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: 'Stats' },
  { to: '/admin/books', label: 'Books', icon: 'Books' },
  { to: '/admin/books/add', label: 'Add Book', icon: 'Add' },
  { to: '/admin/notifications', label: 'Notifications', icon: 'Alert' },
  { to: '/admin/profile', label: 'Profile', icon: 'User' }
];

const Sidebar = () => {
  const { user, logout } = useAuth();
  const links = user?.role === 'admin' ? adminLinks : studentLinks;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span className="sidebar-logo">SG</span>
        <div>
          <h2>Smart Grandalay</h2>
          <p className="sidebar-role">{user?.role === 'admin' ? 'Admin Panel' : 'Student Portal'}</p>
        </div>
      </div>
      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <span className="sidebar-link-icon">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
          <div>
            <p className="sidebar-user-name">{user?.name}</p>
            <p className="sidebar-user-email">{user?.email}</p>
          </div>
        </div>
        <button className="btn btn-outline btn-sm sidebar-logout" onClick={logout}>
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
