import React from "react";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import "./Blogs.css";
import ln1 from "../../assets/home/ln1.webp";
import ln2 from "../../assets/home/ln2.webp";
import ln3 from "../../assets/home/ln3.png";
import visa from "../../assets/home/visa.jpg";
import edu from "../../assets/home/edu.png";


export default function Blogs() {
  const blogs = [
    {
      id: 1,
      date: "September 21, 2025",
      title: "Study in USA from Nepal 2025: Tuition, Living Costs & Tips",
      image:ln1
    },
    {
      id: 2,
      date: "August 24, 2025",
      title:
        "Top Countries to Study Abroad in 2025 | Guide for International Students",
      image:ln2
    },
    {
      id: 3,
      date: "November 21, 2021",
      title: "Admissions Support",
      image:ln3
    },
    {
      id: 4,
      date: "October 15, 2025",
      title: "Education Loan",
      image:edu
    },
    {
      id: 5,
      date: "July 30, 2025",
      title: "Visa Process Simplified: A Complete Guide",
      image:visa
    },
   
  ];

  return (
    <div className="blogs-page">

      {/* HERO BANNER (Like CareerCounseling) */}
      <section className="blogs-hero">
        <div className="blogs-hero-overlay"></div>
        <div className="blogs-hero-content">
          <h1 className="blogs-hero-title">Latest News & Blogs</h1>
          <p className="blogs-hero-subtitle">Stay updated with the latest insights, tips, and guidance for your study abroad journey</p>
          <div className="blogs-breadcrumb">
            <Link to="/" className="blogs-breadcrumb-link">
              <FaHome /> Home
            </Link>
            <span className="blogs-breadcrumb-divider">/</span>
            <span className="blogs-breadcrumb-current">Blogs</span>
          </div>
        </div>
      </section>

      {/* BLOG GRID SECTION */}
      <div className="blogs-container">
        <div className="blogs-grid">
          {blogs.map((blog) => (
            <div key={blog.id} className="blog-card">

              <img src={blog.image} alt={blog.title} className="blog-img" />

              <div className="blog-content">
                <p className="blog-date">{blog.date}</p>

                <h3 className="blog-heading">{blog.title}</h3>

                <Link to={`/blog/${blog.id}`} className="blog-read">
                  Read More <span>▶</span>
                </Link>
              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}