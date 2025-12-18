// src/components/Home/LatestNews.jsx
import React from "react";
import { Link } from "react-router-dom";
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
      id: 1,
      date: "September 21, 2025",
      title: "Study in USA from Nepal 2025: Tuition, Living Costs & Tips",
      image: ln1,
      category: "Study Guide"
    },
    {
      id: 2,
      date: "August 24, 2025", 
      title: "Top Countries to Study Abroad in 2025 | Guide for International Students",
      image: ln2,
      category: "Destinations"
    },
    {
      id: 3,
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
    <section className="latest-news-wrapper">
      {/* NEWS SECTION */}
      <div className="latest-news-section">
        <div className="latest-news-header">
          <h2 className="latest-news-title">Latest News & Insights</h2>
          <p className="latest-news-subtitle">Stay updated with the latest study abroad information and trends</p>
        </div>

        <div className="latest-news-grid">
          {newsData.map((news, index) => (
            <article 
              key={index}
              className="latest-news-card"
            >
              <div className="latest-news-image-container">
                <img 
                  src={news.image}
                  alt={news.title}
                  className="latest-news-image"
                />
                <div className="latest-news-category">{news.category}</div>
                <div className="latest-news-overlay"></div>
              </div>
              
              <div className="latest-news-content">
                <div className="latest-news-meta">
                  <span className="latest-news-date">{news.date}</span>
                </div>
                
                <h3 className="latest-news-title-card">{news.title}</h3>
                
                <div className="latest-news-actions">
                  <Link to={`/blog/${news.id}`} className="latest-read-more-btn">
                    Read More 
                    <svg className="latest-arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none">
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
      <div className="latest-partners-section">
        <div className="latest-partners-header">
          <h2 className="latest-partners-title">Our Accreditations & Partners</h2>
          <p className="latest-partners-subtitle">Trusted by leading global education bodies</p>
        </div>

        <div className="latest-partners-grid">
          {partnersData.map((partner, index) => (
            <div 
              key={index}
              className="latest-partner-card"
              onClick={() => window.open(partner.link, '_blank')}
            >
              <div className="latest-partner-image-container">
                <img 
                  src={partner.image}
                  alt={partner.title}
                  className="latest-partner-image"
                />
              </div>
              <div className="latest-partner-content">
                <h4 className="latest-partner-title">{partner.title}</h4>
                <p className="latest-partner-description">{partner.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}