import React from "react";
import { Link } from "react-router-dom";
import "./TestPreparation.css";
import { 
  FaHome,
  FaBook,
  FaGlobe,
  FaPenNib,
  FaHeadphones,
  FaChartLine,
  FaUsers,
  FaClipboardCheck,
  FaCalendarAlt,
  FaTrophy,
  FaCheckCircle,
  FaChalkboardTeacher,
  FaLanguage,
  FaFileAlt
} from "react-icons/fa";

export default function TestPreparation() {
  return (
    <div className="test-preparation-page">

      {/* HERO SECTION */}
      <section className="test-preparation-hero">
        <div className="test-preparation-hero-overlay"></div>
        <div className="test-preparation-hero-content">
          <h1 className="test-preparation-title">Test Preparation Services</h1>
          <p className="test-preparation-subtitle">Expert coaching for international entrance exams and language tests</p>
          <div className="test-preparation-breadcrumb">
            <Link to="/" className="test-preparation-breadcrumb-link">
              <FaHome /> Home
            </Link>
            <span className="test-preparation-breadcrumb-divider">/</span>
            <span className="test-preparation-breadcrumb-current">Test Preparation</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="test-preparation-intro">
        <div className="container">
          <div className="test-preparation-section-header">
            <h2 className="test-preparation-section-title">Ace Your Exams with Expert Guidance</h2>
            <p className="test-preparation-section-subtitle">
              We provide comprehensive test preparation for various international exams required for 
              study abroad programs. Our experienced trainers help you achieve your target scores.
            </p>
          </div>
        </div>
      </section>

      {/* TEST TYPES SECTION */}
      <section className="test-types-section">
        <div className="container">
          <div className="test-preparation-section-header">
            <h2 className="test-preparation-section-title">Tests We Prepare You For</h2>
            <p className="test-preparation-section-subtitle">
              Comprehensive preparation for all major international exams
            </p>
          </div>

          <div className="test-types-grid">
            
            {/* Language Tests */}
            <div className="test-type-category">
              <h3 className="test-category-title">
                <FaLanguage className="category-icon" />
                Language Proficiency Tests
              </h3>
              <div className="test-cards-grid">
                <div className="test-card">
                  <div className="test-card-icon">
                    <FaGlobe />
                  </div>
                  <div className="test-card-content">
                    <h4 className="test-card-title">IELTS</h4>
                    <p className="test-card-description">
                      International English Language Testing System for UK, Australia, Canada
                    </p>
                  </div>
                </div>
                
                <div className="test-card">
                  <div className="test-card-icon">
                    <FaGlobe />
                  </div>
                  <div className="test-card-content">
                    <h4 className="test-card-title">TOEFL</h4>
                    <p className="test-card-description">
                      Test of English as a Foreign Language for USA and other countries
                    </p>
                  </div>
                </div>
                
                <div className="test-card">
                  <div className="test-card-icon">
                    <FaGlobe />
                  </div>
                  <div className="test-card-content">
                    <h4 className="test-card-title">PTE</h4>
                    <p className="test-card-description">
                      Pearson Test of English for Australia, UK, and New Zealand
                    </p>
                  </div>
                </div>
                
                <div className="test-card">
                  <div className="test-card-icon">
                    <FaGlobe />
                  </div>
                  <div className="test-card-content">
                    <h4 className="test-card-title">Duolingo</h4>
                    <p className="test-card-description">
                      Modern English test accepted by universities worldwide
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Academic Tests */}
            <div className="test-type-category">
              <h3 className="test-category-title">
                <FaBook className="category-icon" />
                Academic Entrance Tests
              </h3>
              <div className="test-cards-grid">
                <div className="test-card">
                  <div className="test-card-icon">
                    <FaPenNib />
                  </div>
                  <div className="test-card-content">
                    <h4 className="test-card-title">SAT</h4>
                    <p className="test-card-description">
                      Scholastic Assessment Test for undergraduate admissions in USA
                    </p>
                  </div>
                </div>
                
                <div className="test-card">
                  <div className="test-card-icon">
                    <FaPenNib />
                  </div>
                  <div className="test-card-content">
                    <h4 className="test-card-title">ACT</h4>
                    <p className="test-card-description">
                      American College Testing for US college admissions
                    </p>
                  </div>
                </div>
                
                <div className="test-card">
                  <div className="test-card-icon">
                    <FaPenNib />
                  </div>
                  <div className="test-card-content">
                    <h4 className="test-card-title">GRE</h4>
                    <p className="test-card-description">
                      Graduate Record Examination for postgraduate studies worldwide
                    </p>
                  </div>
                </div>
                
                <div className="test-card">
                  <div className="test-card-icon">
                    <FaPenNib />
                  </div>
                  <div className="test-card-content">
                    <h4 className="test-card-title">GMAT</h4>
                    <p className="test-card-description">
                      Graduate Management Admission Test for business schools
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* OUR APPROACH SECTION */}
      <section className="test-approach-section">
        <div className="container">
          <div className="test-preparation-section-header">
            <h2 className="test-preparation-section-title">Our Test Preparation Approach</h2>
            <p className="test-preparation-section-subtitle">
              Proven methodology for achieving your target scores
            </p>
          </div>

          <div className="approach-steps">
            <div className="approach-step">
              <div className="approach-step-number">01</div>
              <div className="approach-step-content">
                <FaClipboardCheck className="approach-step-icon" />
                <h3 className="approach-step-title">Diagnostic Assessment</h3>
                <p className="approach-step-text">
                  Initial test to identify your strengths, weaknesses, and current skill level
                </p>
              </div>
            </div>
            
            <div className="approach-step">
              <div className="approach-step-number">02</div>
              <div className="approach-step-content">
                <FaChalkboardTeacher className="approach-step-icon" />
                <h3 className="approach-step-title">Customized Study Plan</h3>
                <p className="approach-step-text">
                  Personalized schedule based on your target score and available preparation time
                </p>
              </div>
            </div>
            
            <div className="approach-step">
              <div className="approach-step-number">03</div>
              <div className="approach-step-content">
                <FaBook className="approach-step-icon" />
                <h3 className="approach-step-title">Expert Coaching</h3>
                <p className="approach-step-text">
                  One-on-one sessions with experienced trainers and comprehensive study materials
                </p>
              </div>
            </div>
            
            <div className="approach-step">
              <div className="approach-step-number">04</div>
              <div className="approach-step-content">
                <FaFileAlt className="approach-step-icon" />
                <h3 className="approach-step-title">Mock Tests & Analysis</h3>
                <p className="approach-step-text">
                  Regular practice tests with detailed performance analysis and improvement tips
                </p>
              </div>
            </div>
            
            <div className="approach-step">
              <div className="approach-step-number">05</div>
              <div className="approach-step-content">
                <FaTrophy className="approach-step-icon" />
                <h3 className="approach-step-title">Score Improvement</h3>
                <p className="approach-step-text">
                  Targeted strategies to improve weak areas and achieve your desired score
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="test-benefits-section">
        <div className="container">
          <div className="test-preparation-section-header">
            <h2 className="test-preparation-section-title">Why Choose SDC?</h2>
            <p className="test-preparation-section-subtitle">
              Get the competitive edge you need for exam success
            </p>
          </div>

          <div className="benefits-grid">
            <div className="benefit-card">
              <FaUsers className="benefit-icon" />
              <h3 className="benefit-title">Experienced Trainers</h3>
              <p className="benefit-text">
                Learn from certified experts with years of teaching experience
              </p>
            </div>
            
            <div className="benefit-card">
              <FaChartLine className="benefit-icon" />
              <h3 className="benefit-title">Proven Strategies</h3>
              <p className="benefit-text">
                Test-taking techniques that have helped thousands achieve high scores
              </p>
            </div>
            
            <div className="benefit-card">
              <FaHeadphones className="benefit-icon" />
              <h3 className="benefit-title">Flexible Scheduling</h3>
              <p className="benefit-text">
                Choose from online or in-person classes that fit your schedule
              </p>
            </div>
            
            <div className="benefit-card">
              <FaCalendarAlt className="benefit-icon" />
              <h3 className="benefit-title">Regular Mock Tests</h3>
              <p className="benefit-text">
                Practice with simulated exams to build confidence and timing
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="test-cta-section">
        <div className="container">
          <div className="test-cta-content">
            <h2 className="test-cta-title">Start Your Test Preparation Journey</h2>
            <p className="test-cta-text">
              Don't let test scores hold you back from your study abroad dreams. 
              Our expert guidance can help you achieve the scores you need for admission.
            </p>
            
            <div className="test-cta-highlights">
              <div className="cta-highlight">
                <FaCheckCircle className="cta-check-icon" />
                <span>Free Demo Class Available</span>
              </div>
              <div className="cta-highlight">
                <FaCheckCircle className="cta-check-icon" />
                <span>Personalized Study Plans</span>
              </div>
              <div className="cta-highlight">
                <FaCheckCircle className="cta-check-icon" />
                <span>Score Improvement Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}