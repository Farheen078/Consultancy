import React from "react";
import { Link } from "react-router-dom"; // Make sure to import Link
import "./LatestNews.css";

import ln1 from "../../assets/home/ln1.webp";
import ln2 from "../../assets/home/ln2.webp";
import ln3 from "../../assets/home/ln3.png";

import web1 from "../../assets/home/web1.png";
import webb from "../../assets/home/Screenshot (212).png";
import web3 from "../../assets/home/web4.png";

export default function LatestNews() {
  const newsData = [
    {
      id: 1, // Add id for routing
      date: "September 21, 2025",
      title: "Study in USA from Nepal 2025: Tuition, Living Costs & Tips",
      image: ln1,
      category: "Study Guide"
    },
    {
      id: 2, // Add id for routing
      date: "August 24, 2025", 
      title: "Top Countries to Study Abroad in 2025 | Guide for International Students",
      image: ln2,
      category: "Destinations"
    },
    {
      id: 3, // Add id for routing
      date: "November 21, 2021",
      title: "Complete Admissions Support for International Students",
      image: ln3,
      category: "Admissions"
    }
  ];

  const partnersData = [
    {
      title: "Accredited By",
      image: web1,
      link: "https://www.icef.com/agency/0010J00001mem0qQAA",
      description: "ICEF Certified Agency"
    },
    {
      title: "Partners", 
      image: webb,
      link: "https://www.britishcouncil.org.np/",
      description: "Global Education Partners"
    },
    {
      title: "A Member Of",
      image: web3,
      link: "https://www.epcan.org.np/",
      description: "Education Promotion Council"
    }
  ];

  return (
    <section className="news-wrapper">
      {/* NEWS SECTION */}
      <div className="news-section">
        <div className="section-header">
          <h2 className="section-title">Latest News & Insights</h2>
          <p className="section-subtitle">Stay updated with the latest study abroad information and trends</p>
        </div>

        <div className="news-grid">
          {newsData.map((news, index) => (
            <article 
              key={index}
              className="news-card"
            >
              <div className="news-image-container">
                <img 
                  src={news.image}
                  alt={news.title}
                  className="news-image"
                />
                <div className="news-category">{news.category}</div>
                <div className="news-overlay"></div>
              </div>
              
              <div className="news-content">
                <div className="news-meta">
                  <span className="news-date">{news.date}</span>
                </div>
                
                <h3 className="news-title">{news.title}</h3>
                
                <div className="news-actions">
                  {/* CHANGE THIS: Use Link instead of button with window.open */}
                  <Link to={`/blog/${news.id}`} className="read-more-btn">
                    Read More 
                    <svg className="arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* PARTNERS SECTION */}
      <div className="partners-section">
        <div className="section-header">
          <h2 className="section-title">Our Accreditations & Partners</h2>
          <p className="section-subtitle">Trusted by leading global education bodies</p>
        </div>

        <div className="partners-grid">
          {partnersData.map((partner, index) => (
            <div 
              key={index}
              className="partner-card"
              onClick={() => window.open(partner.link, '_blank')}
            >
              <div className="partner-image-container">
                <img 
                  src={partner.image}
                  alt={partner.title}
                  className="partner-image"
                />
              </div>
              <div className="partner-content">
                <h4 className="partner-title">{partner.title}</h4>
                <p className="partner-description">{partner.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}