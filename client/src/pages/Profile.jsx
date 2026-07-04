import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../components/DashboardLayout';

const Profile = () => {
  const { user } = useAuth();

  return (
    <DashboardLayout title="My Profile">
      <div className="profile-card card fade-in">
        <div className="profile-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
        <div className="profile-info">
          <h2>{user?.name}</h2>
          <span className={`role-badge role-${user?.role}`}>{user?.role}</span>
          <div className="profile-details">
            <div className="profile-field">
              <label>Email</label>
              <p>{user?.email}</p>
            </div>
            {user?.department && (
              <div className="profile-field">
                <label>Department</label>
                <p>{user.department}</p>
              </div>
            )}
            <div className="profile-field">
              <label>Account Type</label>
              <p>{user?.role === 'admin' ? 'Librarian / Administrator' : 'Student'}</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
