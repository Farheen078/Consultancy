// src/components/MessageFromMD/MessageFromMD.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./MessageFromMD.css";
import { 
  FaHome
} from "react-icons/fa";
import md from "../../assets/home/md.jpg"

export default function MessageFromMD() {
  return (
    <div className="message-md-page">

      {/* SEPARATE HERO SECTION */}
      <section className="message-md-hero-section">
        <h1 className="message-md-title">Message From Managing Director</h1>
        <div className="message-md-breadcrumb">
          <Link to="/" className="message-md-breadcrumb-link">
            <FaHome /> Home
          </Link>
          <span>/</span>
          <p>Message From MD</p>
        </div>
      </section>

      {/* MESSAGE CONTENT SECTION */}
      <div className="message-md-wrapper">
        <div className="message-md-section">

          {/* LEFT IMAGE */}
          <div className="message-md-photo">
            <img 
              src={md}
              alt="Managing Director"
              className="message-md-image"
            />
          </div>
          
          {/* RIGHT TEXT */}
          <div className="message-md-text">
            <div className="message-md-highlight">
              "Education is not just about choosing a country; it's about choosing a future."
            </div>

            <p className="message-md-paragraph">
              Studying abroad is one of the most transformative decisions a student can make. 
              It opens doors to global exposure, world-class education, and opportunities 
              that help shape a successful future.
            </p>

            <p className="message-md-paragraph">
              At SDC, our mission is to guide students with honesty, clarity, and dedication.
              Whether it's Australia, USA, UK, Canada, New Zealand, or South Korea, our team 
              ensures each student receives personalized counseling based on their academic goals, 
              profile, and future aspirations.
            </p>

            <p className="message-md-paragraph">
              We believe that dreams become reality when the right decisions are made at the right time.
              That is why SDC focuses on providing transparent advice, accurate documentation guidance,
              and full support throughout the entire study-abroad journey.
            </p>

            <p className="message-md-paragraph">
              Thank you for trusting SDC. We are honored and proud to be a part of your academic 
              and professional journey toward global success.
            </p>

            <h3 className="message-md-signature">— Managing Director, SDC</h3>
          </div>

        </div>
      </div>

    </div>
  );
}