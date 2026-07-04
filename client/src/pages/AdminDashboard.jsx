import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import DashboardLayout from '../components/DashboardLayout';
import StatCard from '../components/StatCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { dashboardAPI } from '../services/api';
import { useToast } from '../hooks/useToast';

const COLORS = ['#1e40af', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe', '#dbeafe'];

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { toast, showToast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await dashboardAPI.admin();
        setStats(data.data);
      } catch (err) {
        showToast(err.response?.data?.message || 'Failed to load dashboard', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <DashboardLayout title="Admin Dashboard"><LoadingSpinner /></DashboardLayout>;

  const pieData = [
    { name: 'Available', value: stats.availableBooks },
    { name: 'Issued', value: stats.issuedBooks },
    { name: 'Overdue', value: stats.overdueBooks }
  ];

  return (
    <DashboardLayout title="Admin Dashboard" toast={toast}>
      <div className="stats-grid">
        <StatCard title="Total Books" value={stats.totalBooks} icon="Books" color="blue" />
        <StatCard title="Available" value={stats.availableBooks} icon="OK" color="green" />
        <StatCard title="Issued" value={stats.issuedBooks} icon="Out" color="purple" />
        <StatCard title="Returned" value={stats.returnedBooks} icon="In" color="teal" />
        <StatCard title="Overdue" value={stats.overdueBooks} icon="Late" color="red" />
        <StatCard title="Students" value={stats.totalStudents} icon="Users" color="orange" />
      </div>

      {stats.mostBorrowedBook && (
        <div className="highlight-card card">
          <h3>Most Borrowed Book</h3>
          <p><strong>{stats.mostBorrowedBook.title}</strong> by {stats.mostBorrowedBook.author}</p>
          <p className="text-muted">Borrowed {stats.mostBorrowedCount} times</p>
        </div>
      )}

      <div className="charts-grid">
        <div className="chart-card card">
          <h3>Book Status Overview</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        {stats.categoryStats?.length > 0 && (
          <div className="chart-card card">
            <h3>Books by Category</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={stats.categoryStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="_id" tick={{ fontSize: 11 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#1e40af" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="dashboard-section">
        <h2>Recent Activities</h2>
        <div className="table-wrapper card">
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Book</th>
                <th>Issue Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentActivities.length === 0 ? (
                <tr><td colSpan="4" className="text-center">No activities yet</td></tr>
              ) : (
                stats.recentActivities.map((a) => (
                  <tr key={a._id}>
                    <td>{a.studentId?.name || 'N/A'}</td>
                    <td>{a.bookId?.title || 'N/A'}</td>
                    <td>{new Date(a.issueDate).toLocaleDateString()}</td>
                    <td><span className={`status-badge status-${a.status}`}>{a.status}</span></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
