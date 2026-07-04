import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import Navbar from '../components/Navbar';
import Toast from '../components/Toast';
import { useToast } from '../hooks/useToast';

const AdminLogin = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast, showToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await authAPI.login({
        email: form.email.trim().toLowerCase(),
        password: form.password,
        role: 'admin'
      });
      login(data.data);
      showToast('Admin login successful!');
      setTimeout(() => navigate('/admin/dashboard'), 800);
    } catch (err) {
      showToast(err.response?.data?.message || 'Login failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <Navbar />
      <div className="auth-container fade-in">
        <div className="auth-card card admin-card">
          <div className="admin-badge">🔐 Admin Access</div>
          <h2>Admin Login</h2>
          <p className="auth-subtitle">Librarian control panel</p>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Admin Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
            </div>
            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? 'Logging in...' : 'Admin Login'}
            </button>
          </form>
          <p className="auth-footer">
            <Link to="/login/student">Student Login</Link>
          </p>
        </div>
      </div>
      <Toast toast={toast} />
    </div>
  );
};

export default AdminLogin;
