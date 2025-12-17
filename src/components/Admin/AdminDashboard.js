// src/components/Admin/AdminDashboard.jsx - UPDATED VERSION
import React, { useState, useEffect } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './AdminDashboardStyles.css';
import { 
  FaGlobe, FaNewspaper, FaCogs, FaHandshake, 
  FaUserCircle, FaSignOutAlt, FaBars, FaTimes,
  FaChartLine, FaUsers, FaPhone
} from 'react-icons/fa';

export default function AdminDashboard() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const navigate = useNavigate();
  const location = useLocation();
  
  // Use AuthContext for authentication
  const { currentUser, logout } = useAuth();
  const adminEmail = currentUser?.email || localStorage.getItem('adminEmail');

  // Update active menu based on current route
  useEffect(() => {
    const path = location.pathname;
    if (path.includes('/admin/countries')) setActiveMenu('countries');
    else if (path.includes('/admin/blogs')) setActiveMenu('blogs');
    else if (path.includes('/admin/services')) setActiveMenu('services');
    else if (path.includes('/admin/partnerships')) setActiveMenu('partnerships');
    else if (path.includes('/admin/testimonials')) setActiveMenu('testimonials');
    else if (path.includes('/admin/contact')) setActiveMenu('contact');
    else if (path.includes('/admin/md')) setActiveMenu('md');
    else setActiveMenu('dashboard');
  }, [location.pathname]);

  const handleLogout = async () => {
    try {
      const result = await logout();
      if (result.success) {
        navigate('/');
      } else {
        console.error('Logout error:', result.error);
        localStorage.removeItem('adminLoggedIn');
        localStorage.removeItem('adminEmail');
        navigate('/');
      }
    } catch (error) {
      console.error('Logout error:', error);
      localStorage.removeItem('adminLoggedIn');
      localStorage.removeItem('adminEmail');
      navigate('/');
    }
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <FaChartLine />, path: '/admin/dashboard' },
    { id: 'countries', label: 'Countries', icon: <FaGlobe />, path: '/admin/countries' },
    { id: 'blogs', label: 'Blogs', icon: <FaNewspaper />, path: '/admin/blogs' },
    { id: 'services', label: 'Services', icon: <FaCogs />, path: '/admin/services' },
    { id: 'partnerships', label: 'Partnerships', icon: <FaHandshake />, path: '/admin/partnerships' },
    { id: 'testimonials', label: 'Testimonials', icon: <FaUsers />, path: '/admin/testimonials' },
    { id: 'contact', label: 'Contact Info', icon: <FaPhone />, path: '/admin/contact' },
    { id: 'md', label: 'MD Message', icon: <FaUserCircle />, path: '/admin/md' },
  ];

  const handleQuickAdd = () => {
    const activeItem = menuItems.find(m => m.id === activeMenu);
    if (activeItem) {
      navigate(`${activeItem.path}/new`);
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="sdc-admin-dashboard-container">
      {/* Mobile Menu Toggle Button */}
      <button 
        className="sdc-admin-mobile-toggle"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle menu"
      >
        {mobileMenuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Sidebar */}
      <aside className={`sdc-admin-sidebar ${mobileMenuOpen ? 'mobile-visible' : 'mobile-hidden'}`}>
        {/* Admin Profile at Top */}
        <div className="sdc-admin-profile-section">
          <div className="sdc-admin-profile-avatar">
            {adminEmail?.charAt(0).toUpperCase() || 'A'}
          </div>
          <div className="sdc-admin-profile-info">
            <h3 className="sdc-admin-profile-name">Administrator</h3>
            <p className="sdc-admin-profile-email">{adminEmail || 'admin@sdc.com'}</p>
          </div>
        </div>

        <nav className="sdc-admin-nav">
          <div className="sdc-admin-nav-section">
            <ul className="sdc-admin-nav-list">
              {menuItems.map((item) => (
                <li key={item.id} className="sdc-admin-nav-item">
                  <Link
                    to={item.path}
                    className={`sdc-admin-nav-link ${activeMenu === item.id ? 'active' : ''}`}
                    onClick={() => {
                      setActiveMenu(item.id);
                      setMobileMenuOpen(false);
                    }}
                  >
                    <span className="sdc-admin-nav-icon">{item.icon}</span>
                    <span className="sdc-admin-nav-label">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Logout Button at Bottom */}
          <div className="sdc-admin-logout-section">
            <button 
              onClick={handleLogout}
              className="sdc-admin-logout-btn"
              title="Logout"
            >
              <FaSignOutAlt />
              <span>Logout</span>
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="sdc-admin-main-content">
        <header className="sdc-admin-header">
          <div className="sdc-admin-header-left">
            <h1 className="sdc-admin-page-title">
              {menuItems.find(m => m.id === activeMenu)?.label || 'Dashboard'}
            </h1>
            <p className="sdc-admin-breadcrumb">Admin Panel</p>
          </div>
          
          <div className="sdc-admin-header-right">
            <div className="sdc-admin-stats">
              <div className="sdc-admin-stat-item">
                <span className="sdc-admin-stat-label">Countries</span>
                <span className="sdc-admin-stat-value">6</span>
              </div>
              <div className="sdc-admin-stat-item">
                <span className="sdc-admin-stat-label">Blogs</span>
                <span className="sdc-admin-stat-value">5</span>
              </div>
              <div className="sdc-admin-stat-item">
                <span className="sdc-admin-stat-label">Users</span>
                <span className="sdc-admin-stat-value">24</span>
              </div>
            </div>
            
            <div className="sdc-admin-quick-actions">
              <button 
                className="sdc-admin-action-btn" 
                title="Add New"
                onClick={handleQuickAdd}
              >
                +
              </button>
              <button 
                className="sdc-admin-action-btn" 
                title="Refresh"
                onClick={() => window.location.reload()}
              >
                ⟳
              </button>
            </div>
          </div>
        </header>

        <div className="sdc-admin-content-wrapper">
          <Outlet />
        </div>

        <footer className="sdc-admin-footer">
          <p>© {new Date().getFullYear()} SDC Education Consultancy - Admin Panel</p>
          <p className="sdc-admin-footer-note">
            Logged in as: {adminEmail || 'Not logged in'}
          </p>
        </footer>
      </main>
    </div>
  );
}