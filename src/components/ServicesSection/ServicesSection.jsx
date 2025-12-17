import React from "react";
import "./ServicesSection.css";
import { FaUserCheck, FaFileAlt, FaGraduationCap, FaPassport } from "react-icons/fa";

export default function ServiceSection() {
  return (
    <section className="services">
      <div className="services-container">

        {/* LEFT SIDE CONTENT */}
        <div className="services-left">
          <p className="services-tag">We have the best way to make you perfect</p>
          <h2 className="services-title">WHAT WE OFFER?</h2>

          <p className="services-text">
            Study Destination centre education consultancy came into operation a few
            years ago with the purpose of providing essential and genuine counseling for.
          </p>

          <button className="services-btn">Our Services</button>
        </div>

        {/* RIGHT SIDE CARDS */}
        <div className="services-right">

          <div className="service-card">
            <FaUserCheck className="service-icon" />
            <h3>STUDENT SCREENING</h3>
            <p>
              We ensure that applicants meet academic and personal criteria,
              enabling smoother international education transitions.
            </p>
          </div>

          <div className="service-card">
            <FaFileAlt className="service-icon" />
            <h3>DOCUMENTATION GUIDANCE</h3>
            <p>
              Assistance with visa applications, compliance, and immigration paperwork.
            </p>
          </div>

          <div className="service-card">
            <FaGraduationCap className="service-icon" />
            <h3>CAREER COUNSELING</h3>
            <p>
              Personalized guidance for selecting the right academic opportunities.
            </p>
          </div>

          <div className="service-card">
            <FaPassport className="service-icon" />
            <h3>ASSISTANCE ADMISSION</h3>
            <p>
              Guidance to the right destination country based on profile and preferences.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
