// src/components/Navbar/Navbar.js - Updated
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { 
  FaFacebookF, 
  FaLinkedin, 
  FaInstagram, 
  FaBars, 
  FaUser 
} from "react-icons/fa";
import logo from "../../assets/logo/logo.png";
import AdminLoginModal from "../Admin/AdminLoginModal";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [showAdminLoginModal, setShowAdminLoginModal] = useState(false);
  const navigate = useNavigate();

  const toggleDropdown = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setActiveDropdown(null);
  };

  const handleLoginClick = () => {
    setShowAdminLoginModal(true);
  };

  return (
    <nav className="navbar-wrapper">
      {/* Top Bar */}
      <div className="topbar">
        <div className="topbar-content">
          <div className="topbar-left">
            <span>📍Baghbazar Opposite PK Campus Kathmandu, Nepal</span>
            <span>📞+977 1 4247790 [Bagbazar] 5526950 [Lagankhel]</span>
          </div>
          <div className="topbar-right">
            <a href="https://www.facebook.com/SDCEDUcare/" className="social-icon">
              <FaFacebookF />
            </a>
            <a href="https://www.instagram.com/study_destination_consultancy/" className="social-icon">
              <FaInstagram />
            </a>
            <a href="https://www.linkedin.com/company/study-destination-centre/" className="social-icon">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="navbar-container">
        <div className="nav-content">
          {/* Logo */}
          <div className="logo-section">
            <img src={logo} alt="SDC" className="main-logo" />
          </div>

          {/* Desktop Menu */}
          <ul className="menu-desktop">
            <li><Link to="/">Home</Link></li>

            <li className="dropdown">
              <a href="#!" className="dropbtn">Study Abroad ▾</a>
              <ul className="dropdown-menu">
                <li><Link to="/study/germany">Study In Germany</Link></li>
                <li><Link to="/study/australia">Study In Australia</Link></li>
                <li><Link to="/study/usa">Study In USA</Link></li>
                <li><Link to="/study/uk">Study In UK</Link></li>
                <li><Link to="/study/canada">Study In Canada</Link></li>
                <li><Link to="/study/japan">Study In Japan</Link></li>
              </ul>
            </li>

            <li className="dropdown">
              <a href="#!" className="dropbtn">Services ▾</a>
              <ul className="dropdown-menu">
                <li><Link to="/services/career">Career Counseling</Link></li>
                <li><Link to="/services/documentation">Documentation</Link></li>
              </ul>
            </li>

            <li><Link to="/TestPreparation">Test Preparation</Link></li>
            <li><Link to="/blogs">Blogs</Link></li>

            <li className="dropdown">
              <a href="#!" className="dropbtn">About Us ▾</a>
              <ul className="dropdown-menu">
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/md">Message from MD</Link></li>
              </ul>
            </li>

            {/* ✅ UPDATED LOGIN BUTTON - Now opens Admin Login Modal */}
           
            <li><Link to="/contact" className="contact-btn">Contact</Link></li>
             <li>
              <button 
                className="login-nav-btn"
                onClick={handleLoginClick}
              >
                <FaUser />  Login
              </button>
            </li>

          </ul>

          {/* Mobile Menu Button */}
          <button className="mobile-btn" onClick={() => setMobileOpen(!mobileOpen)}>
            <FaBars />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`menu-mobile ${mobileOpen ? "open" : ""}`}>
        <Link to="/" onClick={closeMobileMenu}>Home</Link>
        
        <div className={`mobile-dropdown ${activeDropdown === 'study' ? 'active' : ''}`}>
          <button 
            className="mobile-dropdown-btn" 
            onClick={() => toggleDropdown('study')}
          >
            Study Abroad <span className="dropdown-arrow">▾</span>
          </button>
          <div className="mobile-dropdown-content">
            <Link to="/study/germany" onClick={closeMobileMenu}>Germany</Link>
            <Link to="/study/australia" onClick={closeMobileMenu}>Australia</Link>
            <Link to="/study/usa" onClick={closeMobileMenu}>USA</Link>
            <Link to="/study/uk" onClick={closeMobileMenu}>UK</Link>
            <Link to="/study/canada" onClick={closeMobileMenu}>Canada</Link>
            <Link to="/study/japan" onClick={closeMobileMenu}>Japan</Link>
          </div>
        </div>

        <div className={`mobile-dropdown ${activeDropdown === 'services' ? 'active' : ''}`}>
          <button 
            className="mobile-dropdown-btn"
            onClick={() => toggleDropdown('services')}
          >
            Services <span className="dropdown-arrow">▾</span>
          </button>
          <div className="mobile-dropdown-content">
            <Link to="/services/career" onClick={closeMobileMenu}>Career Counseling</Link>
            <Link to="/services/documentation" onClick={closeMobileMenu}>Documentation</Link>
          </div>
        </div>

        <Link to="/TestPreparation" onClick={closeMobileMenu}>Test Preparation</Link>
        <Link to="/blogs" onClick={closeMobileMenu}>Blogs</Link>

        <div className={`mobile-dropdown ${activeDropdown === 'about' ? 'active' : ''}`}>
          <button 
            className="mobile-dropdown-btn"
            onClick={() => toggleDropdown('about')}
          >
            About Us <span className="dropdown-arrow">▾</span>
          </button>
          <div className="mobile-dropdown-content">
            <Link to="/about" onClick={closeMobileMenu}>About Us</Link>
            <Link to="/md" onClick={closeMobileMenu}>Message from MD</Link>
          </div>
        </div>

        {/* ✅ UPDATED MOBILE LOGIN BUTTON - Now opens Admin Login Modal */}
       

        <Link to="/contact" className="contact-mobile" onClick={closeMobileMenu}>Contact</Link>
         <button 
          className="nav-login-btn"
          onClick={() => {
            handleLoginClick();
            closeMobileMenu();
          }}
        >
          <FaUser /> Login
        </button>
      </div>
      
      {/* ✅ ADMIN LOGIN MODAL */}
      <AdminLoginModal 
        isOpen={showAdminLoginModal} 
        onClose={() => setShowAdminLoginModal(false)} 
      />
    </nav>
  );
}