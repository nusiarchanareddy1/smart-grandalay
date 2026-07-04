import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import StatCard from '../components/StatCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { dashboardAPI, notificationAPI } from '../services/api';
import { useToast } from '../hooks/useToast';

const StudentDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { toast, showToast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      try {
        await notificationAPI.checkDue();
        const { data } = await dashboardAPI.student();
        setStats(data.data);
      } catch (err) {
        showToast(err.response?.data?.message || 'Failed to load dashboard', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <DashboardLayout title="Dashboard"><LoadingSpinner /></DashboardLayout>;

  return (
    <DashboardLayout title="Student Dashboard" toast={toast}>
      <div className="stats-grid">
        <StatCard title="Total Borrowed" value={stats.totalBorrowed} icon="Books" color="blue" />
        <StatCard title="Active Borrows" value={stats.activeBorrows} icon="Out" color="green" />
        <StatCard title="Returned" value={stats.returnedCount} icon="In" color="purple" />
        <StatCard title="Overdue" value={stats.overdueCount} icon="Late" color="red" />
      </div>

      <div className="dashboard-section">
        <div className="section-header">
          <h2>Recent Borrows</h2>
          <Link to="/student/books" className="btn btn-primary btn-sm">Browse Books</Link>
        </div>
        {stats.recentBorrows.length === 0 ? (
          <div className="empty-state card">
            <p>No books borrowed yet.</p>
            <Link to="/student/books" className="btn btn-primary">Find Books</Link>
          </div>
        ) : (
          <div className="table-wrapper card">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Book</th>
                  <th>Issue Date</th>
                  <th>Due Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentBorrows.map((r) => (
                  <tr key={r._id}>
                    <td>{r.bookId?.title || 'N/A'}</td>
                    <td>{new Date(r.issueDate).toLocaleDateString()}</td>
                    <td>{new Date(r.dueDate).toLocaleDateString()}</td>
                    <td><span className={`status-badge status-${r.status}`}>{r.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;
