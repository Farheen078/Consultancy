// src/components/Admin/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase-config';
import './Dashboard.css';
import {
  FaGlobe,
  FaNewspaper,
  FaHandshake,
  FaEnvelope,
  FaUserCircle,
  FaCalendarAlt,
  FaChartLine,
  FaClock,
  FaEye,
  FaCheckCircle,
  FaTimesCircle
} from 'react-icons/fa';

export default function Dashboard() {
  const [stats, setStats] = useState({
    countries: 0,
    blogs: 0,
    partners: 0,
    contactMessages: 0,
    mdMessage: false
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Fetch counts from Firebase
      const [countriesSnap, blogsSnap, partnersSnap, contactSnap, mdSnap] = await Promise.all([
        getDocs(collection(db, 'countries')),
        getDocs(collection(db, 'blogs')),
        getDocs(collection(db, 'partners')),
        getDocs(collection(db, 'contactMessages')),
        getDocs(collection(db, 'mdMessage'))
      ]);

      // Calculate active items
      const activeCountries = countriesSnap.docs.filter(doc => doc.data().active !== false).length;
      const activeBlogs = blogsSnap.docs.filter(doc => doc.data().active !== false).length;
      const activePartners = partnersSnap.docs.filter(doc => doc.data().active !== false).length;
      const unreadContacts = contactSnap.docs.filter(doc => !doc.data().read).length;

      setStats({
        countries: activeCountries,
        blogs: activeBlogs,
        partners: activePartners,
        contactMessages: contactSnap.size,
        unreadContacts: unreadContacts,
        mdMessage: mdSnap.size > 0
      });

      // Generate recent activity (excluding testimonials)
      const activities = [];
      
      // Add recent countries
      countriesSnap.docs.slice(0, 3).forEach(doc => {
        const data = doc.data();
        activities.push({
          id: doc.id,
          type: 'country',
          title: data.name,
          action: data.active ? 'Published' : 'Drafted',
          time: data.updatedAt?.toDate?.() || new Date(),
          icon: <FaGlobe />,
          color: '#4F46E5'
        });
      });

      // Add recent blogs
      blogsSnap.docs.slice(0, 3).forEach(doc => {
        const data = doc.data();
        activities.push({
          id: doc.id,
          type: 'blog',
          title: data.title,
          action: data.active ? 'Published' : 'Drafted',
          time: data.updatedAt?.toDate?.() || new Date(),
          icon: <FaNewspaper />,
          color: '#10B981'
        });
      });

      // Add recent partners
      partnersSnap.docs.slice(0, 2).forEach(doc => {
        const data = doc.data();
        activities.push({
          id: doc.id,
          type: 'partner',
          title: data.title,
          action: data.active ? 'Published' : 'Drafted',
          time: data.updatedAt?.toDate?.() || new Date(),
          icon: <FaHandshake />,
          color: '#F59E0B'
        });
      });

      // Sort by time (most recent first)
      activities.sort((a, b) => b.time - a.time);
      setRecentActivity(activities.slice(0, 6));

      setLastUpdated(new Date().toLocaleTimeString());
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    fetchDashboardData();
  };

  const StatCard = ({ icon, title, value, subtext, color, bgColor }) => (
    <div className="dashboard-stat-card">
      <div className="stat-card-icon" style={{ backgroundColor: bgColor, color: color }}>
        {icon}
      </div>
      <div className="stat-card-content">
        <h3 className="stat-card-value">{loading ? '...' : value}</h3>
        <p className="stat-card-title">{title}</p>
        {subtext && <small className="stat-card-subtext">{subtext}</small>}
      </div>
    </div>
  );

  return (
    <div className="admin-dashboard">
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div className="dashboard-header-left">
          <h1 className="dashboard-title">
            <FaChartLine /> Dashboard Overview
          </h1>
          <p className="dashboard-subtitle">
            Welcome to SDC Education Consultancy Admin Panel
          </p>
        </div>
        <div className="dashboard-header-right">
          <div className="last-updated">
            <FaClock /> Last updated: {lastUpdated}
          </div>
          <button 
            className="refresh-btn" 
            onClick={handleRefresh}
            disabled={loading}
          >
            {loading ? 'Refreshing...' : '⟳ Refresh'}
          </button>
        </div>
      </div>

      {/* Stats Grid - Removed Testimonials Stat Card */}
      <div className="dashboard-stats-grid">
        <StatCard
          icon={<FaGlobe />}
          title="Active Countries"
          value={stats.countries}
          subtext="Published on website"
          color="#4F46E5"
          bgColor="#EEF2FF"
        />
        
        <StatCard
          icon={<FaNewspaper />}
          title="Published Blogs"
          value={stats.blogs}
          subtext="Visible articles"
          color="#10B981"
          bgColor="#D1FAE5"
        />
        
        <StatCard
          icon={<FaHandshake />}
          title="Partners & Accreditations"
          value={stats.partners}
          subtext="Active partnerships"
          color="#F59E0B"
          bgColor="#FEF3C7"
        />
        
        <StatCard
          icon={<FaEnvelope />}
          title="Contact Messages"
          value={stats.contactMessages}
          subtext={`${stats.unreadContacts || 0} unread`}
          color="#8B5CF6"
          bgColor="#F5F3FF"
        />
        
        <StatCard
          icon={<FaUserCircle />}
          title="MD Message"
          value={stats.mdMessage ? 'Active' : 'Not Set'}
          subtext="Managing Director's message"
          color="#06B6D4"
          bgColor="#CFFAFE"
        />
      </div>

      {/* Recent Activity */}
      <div className="dashboard-section">
        <div className="section-header">
          <h2><FaCalendarAlt /> Recent Activity</h2>
          <span className="section-badge">{recentActivity.length} items</span>
        </div>
        
        <div className="recent-activity">
          {loading ? (
            <div className="loading-activity">
              <div className="activity-spinner"></div>
              <p>Loading recent activity...</p>
            </div>
          ) : recentActivity.length > 0 ? (
            <div className="activity-list">
              {recentActivity.map((activity, index) => (
                <div className="activity-item" key={`${activity.id}-${index}`}>
                  <div className="activity-icon" style={{ backgroundColor: activity.color + '20', color: activity.color }}>
                    {activity.icon}
                  </div>
                  <div className="activity-details">
                    <div className="activity-header">
                      <span className="activity-title">{activity.title}</span>
                      <span className={`activity-action ${activity.action.toLowerCase()}`}>
                        {activity.action === 'Published' || activity.action === 'Approved' ? (
                          <FaCheckCircle /> 
                        ) : (
                          <FaTimesCircle />
                        )}
                        {activity.action}
                      </span>
                    </div>
                    <div className="activity-footer">
                      <span className="activity-type">
                        {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}
                      </span>
                      <span className="activity-time">
                        {activity.time.toLocaleDateString()} at {activity.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-activity">
              <FaEye />
              <p>No recent activity found</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="dashboard-quick-stats">
        <div className="stat-summary">
          <h3>Website Status</h3>
          <ul>
            <li>
              <span className="stat-label">Total Content Items:</span>
              <span className="stat-value">
                {stats.countries + stats.blogs + stats.partners}
              </span>
            </li>
            <li>
              <span className="stat-label">Active Items:</span>
              <span className="stat-value active">
                {stats.countries + stats.blogs + stats.partners}
              </span>
            </li>
            <li>
              <span className="stat-label">Pending Review:</span>
              <span className="stat-value pending">{stats.unreadContacts || 0}</span>
            </li>
          </ul>
        </div>
        
        <div className="stat-summary">
          <h3>System Info</h3>
          <ul>
            <li>
              <span className="stat-label">Admin Panel Version:</span>
              <span className="stat-value">v2.0.1</span>
            </li>
            <li>
              <span className="stat-label">Firebase Status:</span>
              <span className="stat-value active">Connected</span>
            </li>
            <li>
              <span className="stat-label">Storage Used:</span>
              <span className="stat-value">~15 MB</span>
            </li>
          </ul>
        </div>
        
        <div className="stat-summary">
          <h3>Quick Actions</h3>
          <div className="quick-actions-buttons">
            <button className="quick-action-btn" onClick={() => window.location.href = '/admin/countries'}>
              <FaGlobe /> Manage Countries
            </button>
            <button className="quick-action-btn" onClick={() => window.location.href = '/admin/blogs'}>
              <FaNewspaper /> Write Blog
            </button>
            <button className="quick-action-btn" onClick={() => window.location.href = '/admin/md'}>
              <FaUserCircle /> Edit MD Message
            </button>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="dashboard-footer-note">
        <p>
          <strong>Note:</strong> This dashboard displays read-only statistics. 
          To manage content, use the respective sections in the sidebar.
        </p>
        <p className="dashboard-help">
          Need help? Check the documentation or contact system administrator.
        </p>
      </div>
    </div>
  );
}