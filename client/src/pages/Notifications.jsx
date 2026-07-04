import { useEffect, useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import { notificationAPI } from '../services/api';
import { useToast } from '../hooks/useToast';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toast, showToast } = useToast();

  const fetchNotifications = async () => {
    try {
      await notificationAPI.checkDue();
      const { data } = await notificationAPI.getAll();
      setNotifications(data.data);
      await notificationAPI.markRead();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to load notifications', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchNotifications(); }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const notificationLabel = (message) => {
    if (message.includes('Overdue')) return 'Late';
    if (message.includes('Reminder')) return 'Due';
    if (message.includes('returned')) return 'OK';
    return 'Book';
  };

  return (
    <DashboardLayout title="Notifications" toast={toast}>
      {loading ? (
        <LoadingSpinner />
      ) : notifications.length === 0 ? (
        <div className="empty-state card">
          <span className="empty-icon">None</span>
          <p>No notifications yet.</p>
        </div>
      ) : (
        <>
          {unreadCount > 0 && (
            <p className="notification-count">{unreadCount} unread notification(s)</p>
          )}
          <div className="notifications-list">
            {notifications.map((n) => (
              <div key={n._id} className={`notification-item card ${!n.read ? 'unread' : ''} fade-in`}>
                <div className="notification-icon">{notificationLabel(n.message)}</div>
                <div className="notification-content">
                  <p>{n.message}</p>
                  <span className="notification-time">
                    {new Date(n.createdAt).toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </DashboardLayout>
  );
};

export default Notifications;
