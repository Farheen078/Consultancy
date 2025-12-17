import React from "react";
import { Link } from "react-router-dom";
import { FaHome, FaCalendarAlt, FaUser, FaUniversity } from "react-icons/fa";
import "./BlogArticle4.css";

// Import image
import blogImage4 from "../../assets/home/edu.png";

export default function BlogArticle4() {
  const article = {
    id: 4,
    date: "June 12, 2025",
    title: "Complete Bank Loan Assistance for Study Abroad",
    category: "Financial Support",
    author: "Study Destination Team",
    image: blogImage4,
    content: `
      <p class="intro4-text">Getting an education loan for studying abroad can be challenging. We simplify the entire process - from application to approval - ensuring you get the financial support you need.</p>
      
      <div class="service4-overview">
        <h3><FaHandshake /> Our Loan Assistance Service</h3>
        <p>We provide complete bank loan assistance, handling everything from loan applications to documentation, and liaising with private and national banks. Our goal is to ensure you get a hassle-free education loan to cover tuition and living expenses overseas.</p>
      </div>
      
      <div class="problem4-solution">
        <h3>Why Students Need Our Help</h3>
        <p>Getting education loans often becomes difficult for students and parents, requiring endless bank visits and document submissions. Many fail not because they're ineligible, but due to lack of proper guidance.</p>
        <p>We have partnerships with banks that readily offer loans to students planning to study abroad.</p>
      </div>
      
      <div class="eligibility4-section">
        <h3><FaCheckCircle /> Am I Eligible for a Bank Loan?</h3>
        <p>To get an educational loan from any bank in Nepal:</p>
        
        <div class="criteria4-box">
          <h4>Basic Requirements:</h4>
          <ul>
            <li><strong>Nepali Citizenship:</strong> Must be a Nepali citizen</li>
            <li><strong>Admission Proof:</strong> Must have secured admission to a foreign university/institution</li>
            <li><strong>Course Type:</strong> Admission should be to a professional/technical course through proper selection</li>
          </ul>
        </div>
      </div>
      
      <div class="documents4-section">
        <h3><FaListAlt /> Required Documents</h3>
        <p>You need to provide the following documents:</p>
        
        <div class="documents4-grid">
          <div class="doc4-category">
            <h4>Academic Documents</h4>
            <ul>
              <li>Mark sheets of last qualifying examination</li>
              <li>Proof of admission to the course</li>
              <li>Course expense schedule</li>
            </ul>
          </div>
          
          <div class="doc4-category">
            <h4>Financial Documents</h4>
            <ul>
              <li>Bank statements (last 6 months)</li>
              <li>Income tax assessment (not older than 2 years)</li>
              <li>Assets and liabilities statement</li>
            </ul>
          </div>
          
          <div class="doc4-category">
            <h4>Additional Documents</h4>
            <ul>
              <li>Scholarship confirmation letter (if any)</li>
              <li>Foreign exchange permit (if applicable)</li>
              <li>Two passport size photographs</li>
              <li>Identity and residence proof (for new customers)</li>
            </ul>
          </div>
        </div>
      </div>
      
      <div class="process4-section">
        <h3>Our Loan Assistance Process</h3>
        <div class="process4-steps">
          <div class="process4-step">
            <div class="step4-number">1</div>
            <h4>Initial Consultation</h4>
            <p>Understand your requirements and eligibility</p>
          </div>
          
          <div class="process4-step">
            <div class="step4-number">2</div>
            <h4>Document Preparation</h4>
            <p>Help gather and organize all required documents</p>
          </div>
          
          <div class="process4-step">
            <div class="step4-number">3</div>
            <h4>Bank Liaison</h4>
            <p>Work with partner banks for smooth processing</p>
          </div>
          
          <div class="process4-step">
            <div class="step4-number">4</div>
            <h4>Follow-up & Approval</h4>
            <p>Track application and help until loan approval</p>
          </div>
        </div>
      </div>
      
      <div class="cta4-section">
        <h3>Need Help with Education Loan?</h3>
        <p>Contact our financial guidance team for personalized assistance.</p>
       
      </div>
    `
  };

  // Remove icon components from content since they can't be rendered in dangerouslySetInnerHTML
  const cleanContent = article.content
    .replace(/<FaHandshake \/>/g, '')
    .replace(/<FaCheckCircle \/>/g, '')
    .replace(/<FaListAlt \/>/g, '');

  return (
    <div className="blog-article4-page">
      {/* HERO BANNER */}
      <section className="blog-article4-hero">
        <div className="blog-article4-hero-content">
          <h1 className="blog-article4-title">{article.title}</h1>
          <div className="article4-meta">
            <span className="article4-date">
              <FaCalendarAlt /> {article.date}
            </span>
            <span className="article4-author">
              <FaUser /> {article.author}
            </span>
            <span className="article4-category">
              <FaUniversity /> {article.category}
            </span>
          </div>
          <div className="blog-article4-breadcrumb">
            <Link to="/" className="blog-article4-breadcrumb-link">
              <FaHome /> Home
            </Link>
            <span className="blog-article4-breadcrumb-divider">/</span>
            <span className="blog-article4-breadcrumb-current">Article</span>
          </div>
        </div>
      </section>

      {/* ARTICLE CONTENT */}
      <div className="blog-article4-container">
        <div className="article4-wrapper">
          
          {/* BLOG IMAGE */}
          <div className="blog-article4-image">
            <img src={article.image} alt="Education Loan Assistance" />
          </div>

          {/* ARTICLE CONTENT */}
          <div className="article4-content">
            <div 
              className="article4-body"
              dangerouslySetInnerHTML={{ __html: cleanContent }}
            />
          </div>

        </div>
      </div>
    </div>
  );
}