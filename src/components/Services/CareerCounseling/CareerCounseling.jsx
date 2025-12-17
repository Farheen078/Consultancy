import React, { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import "./CareerCounseling.css";
import { 
  FaHome, 
  FaUserGraduate, 
  FaUniversity, 
  FaChartLine, 
  FaLightbulb, 
  FaBullseye,
  FaHandsHelping
} from "react-icons/fa";

export default function CareerCounseling() {
  const approachSectionRef = useRef(null);
  const benefitCardsRef = useRef([]);
  const targetCardsRef = useRef([]);
  const stepCardsRef = useRef([]);

  useEffect(() => {
    // Initialize Intersection Observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            observer.unobserve(entry.target); // Stop observing once animated
          }
        });
      },
      {
        threshold: 0.1, // Trigger when 10% of element is visible
        rootMargin: '0px 0px -50px 0px' // Slight offset from bottom
      }
    );

    // Observe approach section
    if (approachSectionRef.current) {
      observer.observe(approachSectionRef.current);
    }

    // Observe all benefit cards
    benefitCardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    // Observe all target cards
    targetCardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    // Observe all step cards
    stepCardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    // Cleanup
    return () => observer.disconnect();
  }, []);

  return (
    <div className="career-counseling-page">

      {/* HERO BANNER */}
      <section className="career-counseling-hero">
        <div className="career-counseling-hero-overlay"></div>
        <div className="career-counseling-hero-content">
          <h1 className="career-counseling-title">Chart Your Career Path with Expert Guidance</h1>
          <p className="career-counseling-subtitle">Make confident decisions about your future with personalized career counseling</p>
          <div className="career-counseling-breadcrumb">
            <Link to="/" className="career-counseling-breadcrumb-link">
              <FaHome /> Home
            </Link>
            <span className="career-counseling-breadcrumb-divider">/</span>
           
            <span className="career-counseling-breadcrumb-current">Career Counseling</span>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="career-counseling-why-section">
        <div className="career-counseling-section-header">
          <h2 className="career-counseling-section-title">Why Professional Career Counseling?</h2>
          <p className="career-counseling-section-subtitle">Investing in the right guidance can shape your entire future</p>
        </div>
        
        <div className="career-counseling-benefits-grid">
          <div 
            className="career-counseling-benefit-card"
            ref={el => benefitCardsRef.current[0] = el}
          >
            <div className="career-counseling-benefit-icon">
              <FaBullseye />
            </div>
            <h3 className="career-counseling-benefit-title">Clear Direction</h3>
            <p className="career-counseling-benefit-text">Stop guessing about your career path. Get a clear roadmap based on your skills, interests, and market demands.</p>
          </div>
          
          <div 
            className="career-counseling-benefit-card"
            ref={el => benefitCardsRef.current[1] = el}
          >
            <div className="career-counseling-benefit-icon">
              <FaLightbulb />
            </div>
            <h3 className="career-counseling-benefit-title">Expert Insights</h3>
            <p className="career-counseling-benefit-text">Access knowledge from industry experts who understand global education trends and job markets.</p>
          </div>
          
          <div 
            className="career-counseling-benefit-card"
            ref={el => benefitCardsRef.current[2] = el}
          >
            <div className="career-counseling-benefit-icon">
              <FaChartLine />
            </div>
            <h3 className="career-counseling-benefit-title">Better Decisions</h3>
            <p className="career-counseling-benefit-text">Make informed choices about courses, universities, and careers that align with your long-term goals.</p>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section 
        className="career-counseling-approach-section"
        ref={approachSectionRef}
      >
        <div className="career-counseling-section-header">
          <h2 className="career-counseling-section-title">Our 4-Step Counseling Process</h2>
          <p className="career-counseling-section-subtitle">A structured approach to career clarity</p>
        </div>
        
        <div className="career-counseling-process-timeline">
          <div 
            className="career-counseling-process-step"
            ref={el => stepCardsRef.current[0] = el}
          >
            <div className="career-counseling-step-number">01</div>
            <div className="career-counseling-step-content">
              <h3 className="career-counseling-step-title">Discovery Session</h3>
              <p className="career-counseling-step-text">We begin by understanding your academic background, interests, personality traits, and aspirations through detailed discussions.</p>
            </div>
          </div>
          
          <div 
            className="career-counseling-process-step"
            ref={el => stepCardsRef.current[1] = el}
          >
            <div className="career-counseling-step-number">02</div>
            <div className="career-counseling-step-content">
              <h3 className="career-counseling-step-title">Career & Course Mapping</h3>
              <p className="career-counseling-step-text">Based on your profile, we identify suitable career paths and academic programs that match your strengths.</p>
            </div>
          </div>
          
          <div 
            className="career-counseling-process-step"
            ref={el => stepCardsRef.current[2] = el}
          >
            <div className="career-counseling-step-number">03</div>
            <div className="career-counseling-step-content">
              <h3 className="career-counseling-step-title">University & Country Selection</h3>
              <p className="career-counseling-step-text">We help you choose the right universities and countries based on budget, lifestyle, and career opportunities.</p>
            </div>
          </div>
          
          <div 
            className="career-counseling-process-step"
            ref={el => stepCardsRef.current[3] = el}
          >
            <div className="career-counseling-step-number">04</div>
            <div className="career-counseling-step-content">
              <h3 className="career-counseling-step-title">Action Plan Creation</h3>
              <p className="career-counseling-step-text">Receive a customized step-by-step plan with deadlines and preparation strategies for your journey.</p>
            </div>
          </div>
        </div>
      </section>

      {/* WHO NEEDS THIS */}
      <section className="career-counseling-who-section">
        <div className="career-counseling-section-header">
          <h2 className="career-counseling-section-title">Who Benefits Most from Our Counseling?</h2>
          <p className="career-counseling-section-subtitle">Whether you're just starting out or looking to change direction</p>
        </div>
        
        <div className="career-counseling-target-grid">
          <div 
            className="career-counseling-target-card"
            ref={el => targetCardsRef.current[0] = el}
          >
            <div className="career-counseling-target-icon">
              <FaUserGraduate />
            </div>
            <div className="career-counseling-target-content">
              <h3 className="career-counseling-target-title">High School Students</h3>
              <p className="career-counseling-target-text">Choosing the right undergraduate program and university for your higher education.</p>
            </div>
          </div>
          
          <div 
            className="career-counseling-target-card"
            ref={el => targetCardsRef.current[1] = el}
          >
            <div className="career-counseling-target-icon">
              <FaUniversity />
            </div>
            <div className="career-counseling-target-content">
              <h3 className="career-counseling-target-title">College Students</h3>
              <p className="career-counseling-target-text">Planning for postgraduate studies abroad or seeking specialized career guidance.</p>
            </div>
          </div>
          
          <div 
            className="career-counseling-target-card"
            ref={el => targetCardsRef.current[2] = el}
          >
            <div className="career-counseling-target-icon">
              <FaChartLine />
            </div>
            <div className="career-counseling-target-content">
              <h3 className="career-counseling-target-title">Working Professionals</h3>
              <p className="career-counseling-target-text">Looking to enhance qualifications, switch careers, or pursue international opportunities.</p>
            </div>
          </div>
          
          <div 
            className="career-counseling-target-card"
            ref={el => targetCardsRef.current[3] = el}
          >
            <div className="career-counseling-target-icon">
              <FaHandsHelping />
            </div>
            <div className="career-counseling-target-content">
              <h3 className="career-counseling-target-title">Parents & Guardians</h3>
              <p className="career-counseling-target-text">Seeking expert advice to guide your children toward successful educational paths.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}