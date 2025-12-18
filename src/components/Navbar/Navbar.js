// src/components/Navbar/Navbar.js - Updated with Scroll Fix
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

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const toggleDropdown = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setActiveDropdown(null);
  };

  const handleNavigation = (path) => {
    scrollToTop();
    navigate(path);
  };

  const handleLoginClick = () => {
    scrollToTop();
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
            <li>
              <Link to="/" onClick={scrollToTop}>Home</Link>
            </li>

            <li className="dropdown">
              <a 
                href="#!" 
                className="dropbtn"
                onClick={(e) => {
                  e.preventDefault();
                  toggleDropdown('study');
                }}
              >
                Study Abroad ▾
              </a>
              <ul className="dropdown-menu">
                <li><Link to="/study/germany" onClick={scrollToTop}>Study In Germany</Link></li>
                <li><Link to="/study/australia" onClick={scrollToTop}>Study In Australia</Link></li>
                <li><Link to="/study/usa" onClick={scrollToTop}>Study In USA</Link></li>
                <li><Link to="/study/uk" onClick={scrollToTop}>Study In UK</Link></li>
                <li><Link to="/study/canada" onClick={scrollToTop}>Study In Canada</Link></li>
                <li><Link to="/study/japan" onClick={scrollToTop}>Study In Japan</Link></li>
              </ul>
            </li>

            <li className="dropdown">
              <a 
                href="#!" 
                className="dropbtn"
                onClick={(e) => {
                  e.preventDefault();
                  toggleDropdown('services');
                }}
              >
                Services ▾
              </a>
              <ul className="dropdown-menu">
                <li><Link to="/services/career" onClick={scrollToTop}>Career Counseling</Link></li>
                <li><Link to="/services/documentation" onClick={scrollToTop}>Documentation</Link></li>
              </ul>
            </li>

            <li>
              <Link to="/TestPreparation" onClick={scrollToTop}>Test Preparation</Link>
            </li>
            <li>
              <Link to="/blogs" onClick={scrollToTop}>Blogs</Link>
            </li>

            <li className="dropdown">
              <a 
                href="#!" 
                className="dropbtn"
                onClick={(e) => {
                  e.preventDefault();
                  toggleDropdown('about');
                }}
              >
                About Us ▾
              </a>
              <ul className="dropdown-menu">
                <li><Link to="/about" onClick={scrollToTop}>About Us</Link></li>
                <li><Link to="/md" onClick={scrollToTop}>Message from MD</Link></li>
              </ul>
            </li>

            {/* ✅ UPDATED LOGIN BUTTON - Now opens Admin Login Modal */}
           
            <li>
              <Link to="/contact" className="contact-btn" onClick={scrollToTop}>Contact</Link>
            </li>
             <li>
              <button 
                className="login-nav-btn"
                onClick={handleLoginClick}
              >
                <FaUser /> Login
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
        <Link to="/" onClick={() => { scrollToTop(); closeMobileMenu(); }}>Home</Link>
        
        <div className={`mobile-dropdown ${activeDropdown === 'study' ? 'active' : ''}`}>
          <button 
            className="mobile-dropdown-btn" 
            onClick={() => toggleDropdown('study')}
          >
            Study Abroad <span className="dropdown-arrow">▾</span>
          </button>
          <div className="mobile-dropdown-content">
            <Link to="/study/germany" onClick={() => { scrollToTop(); closeMobileMenu(); }}>Germany</Link>
            <Link to="/study/australia" onClick={() => { scrollToTop(); closeMobileMenu(); }}>Australia</Link>
            <Link to="/study/usa" onClick={() => { scrollToTop(); closeMobileMenu(); }}>USA</Link>
            <Link to="/study/uk" onClick={() => { scrollToTop(); closeMobileMenu(); }}>UK</Link>
            <Link to="/study/canada" onClick={() => { scrollToTop(); closeMobileMenu(); }}>Canada</Link>
            <Link to="/study/japan" onClick={() => { scrollToTop(); closeMobileMenu(); }}>Japan</Link>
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
            <Link to="/services/career" onClick={() => { scrollToTop(); closeMobileMenu(); }}>Career Counseling</Link>
            <Link to="/services/documentation" onClick={() => { scrollToTop(); closeMobileMenu(); }}>Documentation</Link>
          </div>
        </div>

        <Link to="/TestPreparation" onClick={() => { scrollToTop(); closeMobileMenu(); }}>Test Preparation</Link>
        <Link to="/blogs" onClick={() => { scrollToTop(); closeMobileMenu(); }}>Blogs</Link>

        <div className={`mobile-dropdown ${activeDropdown === 'about' ? 'active' : ''}`}>
          <button 
            className="mobile-dropdown-btn"
            onClick={() => toggleDropdown('about')}
          >
            About Us <span className="dropdown-arrow">▾</span>
          </button>
          <div className="mobile-dropdown-content">
            <Link to="/about" onClick={() => { scrollToTop(); closeMobileMenu(); }}>About Us</Link>
            <Link to="/md" onClick={() => { scrollToTop(); closeMobileMenu(); }}>Message from MD</Link>
          </div>
        </div>

        {/* ✅ MOBILE LOGIN BUTTON */}
       

        <Link to="/contact" className="contact-mobile" onClick={() => { scrollToTop(); closeMobileMenu(); }}>Contact</Link>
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