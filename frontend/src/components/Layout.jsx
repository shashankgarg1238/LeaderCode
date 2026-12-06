import { useContext, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import {
  LayoutDashboard,
  FileText,
  Bookmark,
  Target,
  CalendarCheck,
  Bot,
  User,
  LogOut,
  Code2,
  Menu,
  X,
} from 'lucide-react';

// Layout component wrapping authenticated pages with minimalist Notion-inspired sidebar
const Layout = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isMentorPage = location.pathname === '/mentor';

  const handleLogout = () => {
    setMobileMenuOpen(false);
    logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Notes', path: '/notes', icon: FileText },
    { label: 'Bookmarks', path: '/bookmarks', icon: Bookmark },
    { label: 'Goals', path: '/goals', icon: Target },
    { label: 'Revisions', path: '/revisions', icon: CalendarCheck },
    { label: 'Mentor AI', path: '/mentor', icon: Bot },
    { label: 'Profile', path: '/profile', icon: User },
  ];

  return (
    <div className="app-container">
      {/* Mobile Topbar */}
      <header className="mobile-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div className="logo-badge" style={{ width: '28px', height: '28px' }}>
            <Code2 size={16} />
          </div>
          <span className="brand-title" style={{ fontSize: '1.05rem' }}>LeaderCode</span>
        </div>
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>

      {/* Mobile Sidebar Backdrop */}
      <div
        className={`sidebar-backdrop ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`sidebar ${mobileMenuOpen ? 'open' : ''}`}>
        <div>
          {/* Brand Header */}
          <div className="sidebar-header">
            <div className="logo-badge">
              <Code2 size={18} />
            </div>
            <span className="brand-title">LeaderCode</span>
          </div>

          {/* Navigation Links */}
          <nav className="nav-links">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    isActive ? 'nav-item active' : 'nav-item'
                  }
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* User Info & Logout Footer */}
        <div className="user-section">
          <div className="user-info">
            <div className="avatar-circle">
              {user?.leetcodeStats?.avatar ? (
                <img src={user.leetcodeStats.avatar} alt="Avatar" />
              ) : (
                user?.name?.charAt(0).toUpperCase() || 'U'
              )}
            </div>
            <div className="user-details">
              <div className="user-name">{user?.name || 'User'}</div>
              <div className="user-email">{user?.email || ''}</div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="btn btn-secondary"
            style={{ width: '100%', justifyContent: 'flex-start', border: 'none', background: 'transparent' }}
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className={isMentorPage ? 'main-content main-content-flush' : 'main-content'}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
