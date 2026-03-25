import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, LayoutDashboard, Database, BookOpen, Layers } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return <>{children}</>;

  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="branding">
          <span className="eyebrow">Internal Operational Center</span>
          <h1>BAIRD Lab Hub</h1>
        </div>
        <nav className="nav-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            Dashboard
          </Link>
          <Link to="/deployments" className={`nav-link ${location.pathname === '/deployments' ? 'active' : ''}`}>
            AI Deployments
          </Link>
        </nav>
        <div className="topbar-actions">
          <div className="user-pill">
            <span className="small">Role:</span>
            <strong>{user.role}</strong>
          </div>
          <button className="btn btn-ghost" onClick={handleLogout} title="Logout">
            <LogOut size={18} />
          </button>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
};

export default Layout;
