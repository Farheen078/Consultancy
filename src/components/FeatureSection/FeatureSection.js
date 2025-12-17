import React from 'react';
import './FeatureSection.css';

export default function FeatureSection() {
  const features = [
    { title: "Visa Grants", desc: "Hassle-free visa assistance." },
    { title: "Top Universities", desc: "Access to world-class institutions." },
    { title: "Scholarships", desc: "Get guidance on available funding." },
    { title: "Career Support", desc: "Build your future abroad." },
    { title: "Visa Grants", desc: "Hassle-free visa assistance." },
  ];

  return (
    <section className="feature-section">
      <h2>Your trusted companion throughout your study abroad journey.</h2>

      <div className="feature-grid">
        {features.map((item, index) => (
          <div key={index} className="feature-card">
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
