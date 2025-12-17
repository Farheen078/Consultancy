import React from "react";
import { Link } from "react-router-dom";
import { FaHome, FaCalendarAlt, FaUser } from "react-icons/fa";
import "./BlogArticle3.css";

// Import your blog image
import blogImage3 from "../../assets/home/ln3.png";

export default function BlogArticle3() {
  
  
  const article = {
    id: 3,
    date: "November 21, 2021",
    title: "Admissions Support",
    category: "Guidance",
    author: "Study Destination Team",
    image: blogImage3,
    content: `
      <p>Choosing the right country and university for studying abroad can be daunting. With so many options worldwide, making the right choice is critical. Study Destination helps you navigate this process with our comprehensive admissions support.</p>
      
      <h2>Lucky 7 Steps to a Successful Future</h2>
      
      <h3>Step 1: Profiling</h3>
      <p>We assign a professional counsellor who conducts comprehensive profiling based on your academic qualifications, career goals, and financial status. Optional Psychometric Assessment CMAP+ helps identify your best matches.</p>
      
      <h3>Step 2: Standardized Tests</h3>
      <p>We review your test scores (GRE, GMAT, SAT, IELTS, TOEFL) and guide you on target scores for your chosen universities. We also help with test registration if needed.</p>
      
      <h3>Step 3: Country/University/Course Selection</h3>
      <p>Our counsellors shortlist appropriate universities after analyzing your profile. We help you make informed choices based on your goals and budget.</p>
      
      <h3>Step 4: Document Editing</h3>
      <p>Our professional editorial team reviews your documents to improve content, grammar, tone, and structure, ensuring your application presents you in the best possible manner.</p>
      
      <h3>Step 5: Application Review and Submission</h3>
      <p>We conduct final review sessions to ensure all details are accurate before submission. This maximizes your chances of admission.</p>
      
      <h3>Step 6: Interview Preparation</h3>
      <p>We provide interview preparatory sessions with professionals who know the questions universities typically ask prospective students.</p>
      
      <h3>Step 7: Visa Counselling</h3>
      <p>Our visa consultants guide you through documentation and interview preparation to avoid delays or rejections in the visa process.</p>
      
      <h2>Value Added Services</h2>
      <p>Study Destination also offers complementary services including pre-departure briefing, post-arrival support, and ongoing assistance throughout your study abroad journey.</p>
    `
  };

  return (
    <div className="blog-article-page">
      {/* HERO BANNER */}
      <section className="blog-article-hero">
        <div className="blog-article-hero-overlay"></div>
        <div className="blog-article-hero-content">
          <h1 className="blog-article-title">{article.title}</h1>
          <div className="article-meta">
            <span className="article-date">
              <FaCalendarAlt /> {article.date}
            </span>
            <span className="article-author">
              <FaUser /> {article.author}
            </span>
          </div>
          <div className="blog-article-breadcrumb">
            <Link to="/" className="blog-article-breadcrumb-link">
              <FaHome /> Home
            </Link>
            <span className="blog-article-breadcrumb-divider">/</span>
            <span className="blog-article-breadcrumb-current">Article</span>
          </div>
        </div>
      </section>

      {/* ARTICLE CONTENT */}
      <div className="blog-article-container">
        <div className="article-wrapper">
          
          {/* BLOG IMAGE AT TOP */}
          <div className="blog-article-image3">
            <img src={article.image} alt={article.title} />
          </div>

          {/* ARTICLE CONTENT */}
          <div className="article-content">
            <div 
              className="article-body"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </div>

        </div>
      </div>
    </div>
  );
}