import Sidebar from './Sidebar';
import Toast from './Toast';

const DashboardLayout = ({ children, title, toast }) => (
  <div className="dashboard-layout">
    <Sidebar />
    <main className="dashboard-main">
      {title && <header className="dashboard-header"><h1>{title}</h1></header>}
      <div className="dashboard-content fade-in">
        {children}
      </div>
    </main>
    <Toast toast={toast} />
  </div>
);

export default DashboardLayout;
