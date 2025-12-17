import React from "react";
import "./Footer.css";
import { FaFacebookF, FaInstagram, FaLinkedin, FaYoutube, FaTwitter } from "react-icons/fa";
import logo from "../../assets/logo/logo.png";

export default function Footer() {
  return (
    <footer className="footer-wrapper">
      <div className="footer-main">
        
        {/* LOGO AND DESCRIPTION */}
        <div className="footer-brand">
          <img src={logo} alt="SDC Education" className="footer-logo" />
          <p className="footer-desc">
            Your trusted partner for global education opportunities. 
          </p>
        </div>

        {/* HEAD OFFICE */}
        <div className="footer-section">
          <h4>Head Office</h4>
          <div className="contact-info">
            <p>Baghbazar Opposite PK Campus, Kathmandu, Nepal</p>
            <p>P.O BOX: 8975 | EPC: 2080</p>
            <p>Phone: +977 1 4247790 | Mobile: 9841528578</p>
            <p>Email: sdceducation2015@gmail.com</p>
            <p>Skype ID: SDCEDUCATION</p>
          </div>
        </div>

        {/* BRANCH OFFICE */}
        <div className="footer-section">
          <h4>Branch Office</h4>
          <div className="contact-info">
            <p>LaganKhel, Near Global IME Bank, Lalitpur, Nepal</p>
            <p>Phone: +977 1 5526950</p>
            <p>Email: sdceducation2015@gmail.com</p>
            <p>Skype ID: SDCEDUCATION</p>
          </div>
        </div>

        {/* AUSTRALIA OFFICE & SOCIAL */}
        <div className="footer-section">
          <h4>Australia Office</h4>
          <div className="contact-info">
            <p>023 River Avenue, Carramar, Sydney</p>
            <p>Contact: 1800 907 197 | Mobile: +61 424 012 240</p>
          </div>

          {/* SOCIAL LINKS */}
          <div className="social-section">
            <h4>Follow Us</h4>
            <div className="footer-social-icons">
              <a href="https://www.facebook.com/SDCEDUcare/" className="footer-social-icon" >
                <FaFacebookF />
              </a>
              <a href="https://www.instagram.com/study_destination_consultancy/" className="footer-social-icon" >
                <FaInstagram />
              </a>
              <a href="https://www.linkedin.com/company/study-destination-centre/" className="footer-social-icon" >
                <FaLinkedin />
              </a>
              <a href="https://www.youtube.com/@SDCEDU" className="footer-social-icon" >
                <FaYoutube />
              </a>
              <a href="https://x.com/home" className="footer-social-icon" >
                <FaTwitter />
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} SDC Education Consultancy. All rights reserved.</p>
        <p>Developed by <span>Web Creation Nepal</span></p>
      </div>
    </footer>
  );
}