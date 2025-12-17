import React from "react";
import { Link } from "react-router-dom";
import { 
  FaHome, 
  FaStar
} from "react-icons/fa";
import "./AboutUs.css";
import home2Image from '../../assets/home/home2.jpg'; // adjust path based on your structure
import sliderImage from '../../assets/home/slider.jpg';


export default function AboutUs() {
  return (
    <div className="about-us-page">

      {/* HERO BANNER */}
      <section className="about-us-hero">
        <div className="about-us-hero-overlay"></div>
        <div className="about-us-hero-content">
          <h1 className="about-us-hero-title">About Study Destination Center</h1>
          <p className="about-us-hero-subtitle">
            Your trusted partner in global education since 2015
          </p>
          <div className="about-us-breadcrumb">
            <Link to="/" className="about-us-breadcrumb-link">
              <FaHome /> Home
            </Link>
            <span className="about-us-breadcrumb-divider">/</span>
            <span className="about-us-breadcrumb-current">About Us</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="about-intro-section">
        <div className="about-container">
          <div className="about-section-header">
            <h2 className="about-section-title">Who We Are</h2>
            <div className="about-section-divider"></div>
          </div>
          
          <div className="intro-content">
            <div className="intro-text">
              <h3 className="intro-heading">
                Empowering Dreams, Building Futures
              </h3>
              <p className="intro-paragraph">
                <strong>Study Destination Center (SDC) Education Consultancy</strong> is one of Nepal's premier destinations for students aspiring to study abroad and pursue test preparation. We are a team of dedicated professionals committed to providing outstanding support to deserving prospective students.
              </p>
              <p className="intro-paragraph">
                We offer comprehensive test preparation, admissions services, and financial advice for students seeking further education in countries including the <strong>USA, Canada, UK, South Korea, Australia, New Zealand, and Denmark</strong>.
              </p>
              <p className="intro-paragraph">
                Our mission is to provide innovative, time-saving admission information that simplifies what can otherwise be a laborious application process, making global education accessible to all deserving students.
              </p>
            </div>
            <div className="intro-image">
              <img 
                src={sliderImage}
                alt="SDC Education Consultancy Team" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* SUCCESS STORY */}
      <section className="about-success-section">
        <div className="about-container">
          <div className="success-content">
            <div className="success-image">
              <img 
                src={home2Image}
                alt="Successful Students" 
              />
            </div>
            <div className="success-text">
              <h2 className="success-title">Our Track Record of Success</h2>
              <p className="success-description">
                Study Destination Center (SDC) Education Consultancy stands on a foundation of quality service and reliability, forming the roots of individual success for study abroad and future careers for over a decade.
              </p>
              <p className="success-description">
                These strong roots have been nurtured by our unwavering belief that <strong>client satisfaction is the foundation upon which we are built</strong>. Our success stems from our commitment to excellence in all services we render.
              </p>
              <p className="success-description">
                A considerable number of our students have already gained admission to some of the most prestigious colleges and universities abroad, actively shaping their futures and careers.
              </p>
              <div className="success-highlight">
                <FaStar />
                <span>One of the best international student recruitment and solutions companies in Nepal</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="about-cta-section">
        <div className="about-container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Start Your Journey?</h2>
            <p className="cta-subtitle">
              Let us help you achieve your dream of studying abroad with professional guidance every step of the way.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}