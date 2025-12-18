import React from "react";
import "./Hero.css";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";


export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1>
          Your Gateway to <span>Global Education</span>
        </h1>

        <p className="hero-subtext">
          Study in Australia, Germany, UK, Canada, and more with expert counseling & hassle-free visa processing.
        </p>

        <div className="hero-btns">
  <Link to="/contact">
    <button className="btn-primary">
      Book Free Counseling <FaArrowRight className="arrow-icon" />
    </button>
  </Link>
  <Link to="/contact">
    <button className="btn-outline">Contact Us</button>
  </Link>
</div>
      </div>

    
    </section>
  );
}
