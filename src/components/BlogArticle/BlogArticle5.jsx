import React from "react";
import { Link } from "react-router-dom";
import { FaHome, FaCalendarAlt, FaUser, FaPassport } from "react-icons/fa";
import "./BlogArticle5.css";

// Import visa image
import visaImage from "../../assets/home/visa.jpg";

export default function BlogArticle5() {
  const article = {
    id: 5,
    date: "July 30, 2025",
    title: "Visa Assistance: High Success Rate Guaranteed",
    category: "Visa Support",
    author: "Study Destination Visa Team",
    image: visaImage,
    content: `
      <div class="intro5-section">
        <p>We provide complete visa assistance - from application filling to document preparation - meeting the highest standards required by visa offices worldwide.</p>
      </div>
      
      <div class="expertise5-section">
        <h3>Our Visa Expertise</h3>
        <p>Our experts have years of experience in visa procedures and stay updated with changing regulations, ensuring high visa success rates for all countries.</p>
      </div>
      
      <div class="stats5-section">
        <h3>Our Success Statistics</h3>
        <div class="stats5-container">
          <div class="stat5-item">
            <div class="stat5-value">95%</div>
            <div class="stat5-label">Success Rate</div>
          </div>
          <div class="stat5-item">
            <div class="stat5-value">5000+</div>
            <div class="stat5-label">Students Helped</div>
          </div>
          <div class="stat5-item">
            <div class="stat5-value">50+</div>
            <div class="stat5-label">Countries Covered</div>
          </div>
          <div class="stat5-item">
            <div class="stat5-value">15+</div>
            <div class="stat5-label">Years Experience</div>
          </div>
        </div>
      </div>
      
      <div class="services5-section">
        <h3>Our Complete Visa Services</h3>
        
        <div class="service5-item">
          <h4>Document Preparation</h4>
          <p>Every document is scrutinized by internationally experienced Immigration Attorneys to meet stringent embassy standards.</p>
        </div>
        
        <div class="service5-item">
          <h4>Application Assistance</h4>
          <p>Complete help with visa application forms for all countries.</p>
        </div>
        
        <div class="service5-item">
          <h4>Mock Interviews</h4>
          <p>We prepare students for visa interviews through realistic practice sessions.</p>
        </div>
        
        <div class="service5-item">
          <h4>Ongoing Support</h4>
          <p>Continuous guidance until visa approval and passport collection.</p>
        </div>
      </div>
      
      <div class="process5-section">
        <h3>Our Visa Process</h3>
        <div class="process5-steps">
          <div class="process5-step">
            <div class="step5-number">1</div>
            <h4>Consultation</h4>
            <p>Understand your requirements and country choice</p>
          </div>
          <div class="process5-step">
            <div class="step5-number">2</div>
            <h4>Document Collection</h4>
            <p>Gather and verify all required documents</p>
          </div>
          <div class="process5-step">
            <div class="step5-number">3</div>
            <h4>Application Filing</h4>
            <p>Complete and submit visa applications</p>
          </div>
          <div class="process5-step">
            <div class="step5-number">4</div>
            <h4>Interview Preparation</h4>
            <p>Mock interviews and coaching</p>
          </div>
          <div class="process5-step">
            <div class="step5-number">5</div>
            <h4>Follow-up</h4>
            <p>Track application and assist until approval</p>
          </div>
        </div>
      </div>
      
      <div class="why-choose5-section">
        <h3>Why Choose Our Visa Services?</h3>
        <ul>
          <li>High success rate across all countries</li>
          <li>Up-to-date knowledge of changing regulations</li>
          <li>Experienced Immigration Attorneys review every case</li>
          <li>Strong relationships with Immigration and High Commission Offices</li>
          <li>Comprehensive mock interview sessions</li>
          <li>Hassle-free processing from start to finish</li>
        </ul>
      </div>
      
      <div class="cta5-section">
        <h3>Looking for Hassle-Free Visa Processing?</h3>
        <p>Consult our study abroad counsellors for expert guidance on your visa application.</p>
       
      </div>
    `
  };

  return (
    <div className="blog-article5-page">
      {/* HERO BANNER */}
      <section className="blog-article5-hero">
        <div className="blog-article5-hero-content">
          <h1 className="blog-article5-title">{article.title}</h1>
          <div className="article5-meta">
            <span className="article5-date">
              <FaCalendarAlt /> {article.date}
            </span>
            <span className="article5-author">
              <FaUser /> {article.author}
            </span>
            <span className="article5-category">
              <FaPassport /> {article.category}
            </span>
          </div>
          <div className="blog-article5-breadcrumb">
            <Link to="/" className="blog-article5-breadcrumb-link">
              <FaHome /> Home
            </Link>
            <span className="blog-article5-breadcrumb-divider">/</span>
            <span className="blog-article5-breadcrumb-current">Article</span>
          </div>
        </div>
      </section>

      {/* ARTICLE CONTENT WITH WIDE CONTAINER */}
      <div className="blog-article5-container wide">
        <div className="article5-wrapper">
          
          {/* BLOG IMAGE */}
          <div className="blog-article5-image">
            <img src={article.image} alt={article.title} />
            <div className="image5-caption">
              Expert visa assistance for all countries with high success rate
            </div>
          </div>

          {/* ARTICLE CONTENT */}
          <div className="article5-content">
            <div 
              className="article5-body"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </div>

        </div>
      </div>
    </div>
  );
}