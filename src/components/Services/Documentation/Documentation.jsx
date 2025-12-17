import React from "react";
import { Link } from "react-router-dom";
import "./Documentation.css";
import { 
  FaHome, 
  FaFileAlt, 
  FaFileInvoiceDollar, 
  FaUserCheck, 
  FaFileSignature,
  FaHandHoldingUsd,
  FaPlane,
  FaHotel,
  FaCar,
  FaBriefcase
} from "react-icons/fa";

export default function DocumentationServices() {
  return (
    <div className="documentation-services-page">

      {/* HERO SECTION */}
      <section className="documentation-services-hero">
        <div className="documentation-services-hero-overlay"></div>
        <div className="documentation-services-hero-content">
          <h1 className="documentation-services-title">Visa Documentation Services</h1>
          <p className="documentation-services-subtitle">Complete visa documentation support for your study abroad journey</p>
          <div className="documentation-services-breadcrumb">
            <Link to="/" className="documentation-services-breadcrumb-link">
              <FaHome /> Home
            </Link>
            <span className="documentation-services-breadcrumb-divider">/</span>
           
            <span className="documentation-services-breadcrumb-current">Documentation</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="documentation-services-intro">
        <div className="documentation-services-section-header">
          <h2 className="documentation-services-section-title">Comprehensive Visa Documentation Support</h2>
          <p className="documentation-services-section-subtitle">
            Study Destination Center (SDC) Education Consultancy provides excellent visa documentation services. 
            When applying for a student visa, certain documents must be presented at the consulate. 
            We help students prepare all required documents professionally and accurately.
          </p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="documentation-services-list-section">
        <div className="documentation-services-section-header">
          <h2 className="documentation-services-section-title">Our Documentation Services</h2>
          <p className="documentation-services-section-subtitle">
            We provide end-to-end documentation support for your study abroad journey
          </p>
        </div>
        
        <div className="documentation-services-grid">
          
          <div className="documentation-service-card">
            <div className="documentation-service-icon">
              <FaFileInvoiceDollar />
            </div>
            <div className="documentation-service-content">
              <h3 className="documentation-service-title">CA Report</h3>
              <p className="documentation-service-description">
                Professional Chartered Accountant reports for financial documentation and verification.
              </p>
            </div>
          </div>
          
          <div className="documentation-service-card">
            <div className="documentation-service-icon">
              <FaFileAlt />
            </div>
            <div className="documentation-service-content">
              <h3 className="documentation-service-title">Valuation Report</h3>
              <p className="documentation-service-description">
                Property and asset valuation reports for visa application requirements.
              </p>
            </div>
          </div>
          
          <div className="documentation-service-card">
            <div className="documentation-service-icon">
              <FaUserCheck />
            </div>
            <div className="documentation-service-content">
              <h3 className="documentation-service-title">Mock Interview</h3>
              <p className="documentation-service-description">
                Practice visa interviews with experts to prepare for consulate interviews.
              </p>
            </div>
          </div>
          
          <div className="documentation-service-card">
            <div className="documentation-service-icon">
              <FaFileSignature />
            </div>
            <div className="documentation-service-content">
              <h3 className="documentation-service-title">Application Forms</h3>
              <p className="documentation-service-description">
                Accurate filling and submission of all visa and university application forms.
              </p>
            </div>
          </div>
          
          <div className="documentation-service-card">
            <div className="documentation-service-icon">
              <FaHandHoldingUsd />
            </div>
            <div className="documentation-service-content">
              <h3 className="documentation-service-title">Bank Loan Assistance</h3>
              <p className="documentation-service-description">
                Guidance and support for education loan applications and documentation.
              </p>
            </div>
          </div>
          
          <div className="documentation-service-card">
            <div className="documentation-service-icon">
              <FaPlane />
            </div>
            <div className="documentation-service-content">
              <h3 className="documentation-service-title">Travel & Forex</h3>
              <p className="documentation-service-description">
                Assistance with travel arrangements and foreign exchange requirements.
              </p>
            </div>
          </div>
          
          <div className="documentation-service-card">
            <div className="documentation-service-icon">
              <FaCar />
            </div>
            <div className="documentation-service-content">
              <h3 className="documentation-service-title">Airport Pickup</h3>
              <p className="documentation-service-description">
                Arranging airport pickup services upon arrival in your study destination.
              </p>
            </div>
          </div>
          
          <div className="documentation-service-card">
            <div className="documentation-service-icon">
              <FaHotel />
            </div>
            <div className="documentation-service-content">
              <h3 className="documentation-service-title">Accommodation Arrangement</h3>
              <p className="documentation-service-description">
                Help in finding and securing suitable accommodation near your university.
              </p>
            </div>
          </div>
          
          <div className="documentation-service-card">
            <div className="documentation-service-icon">
              <FaBriefcase />
            </div>
            <div className="documentation-service-content">
              <h3 className="documentation-service-title">Job Placement Support</h3>
              <p className="documentation-service-description">
                Assistance with part-time job placements and career opportunities abroad.
              </p>
            </div>
          </div>
          
          
          
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="documentation-services-process">
        <div className="documentation-services-section-header">
          <h2 className="documentation-services-section-title">Our Documentation Process</h2>
          <p className="documentation-services-section-subtitle">A systematic approach to perfect documentation</p>
        </div>
        
        <div className="documentation-process-steps">
          <div className="documentation-process-step">
            <div className="documentation-process-number">1</div>
            <div className="documentation-process-content">
              <h3 className="documentation-process-title">Document Checklist</h3>
              <p className="documentation-process-text">Providing a complete list of required documents based on your destination country</p>
            </div>
          </div>
          
          <div className="documentation-process-step">
            <div className="documentation-process-number">2</div>
            <div className="documentation-process-content">
              <h3 className="documentation-process-title">Document Preparation</h3>
              <p className="documentation-process-text">Assisting in gathering, verifying, and organizing all required documents</p>
            </div>
          </div>
          
          <div className="documentation-process-step">
            <div className="documentation-process-number">3</div>
            <div className="documentation-process-content">
              <h3 className="documentation-process-title">Review & Correction</h3>
              <p className="documentation-process-text">Expert review of all documents and making necessary corrections</p>
            </div>
          </div>
          
          <div className="documentation-process-step">
            <div className="documentation-process-number">4</div>
            <div className="documentation-process-content">
              <h3 className="documentation-process-title">Submission Ready</h3>
              <p className="documentation-process-text">Final organization and preparation for visa application submission</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="documentation-services-cta">
        <div className="documentation-services-cta-content">
          <h2 className="documentation-services-cta-title">Get Your Documentation Right The First Time</h2>
          <p className="documentation-services-cta-text">
            Visa rejections often occur due to improper documentation. With our expert documentation services, 
            we ensure every document is perfect, increasing your chances of visa approval significantly.
          </p>
        
        </div>
      </section>

    </div>
  );
}