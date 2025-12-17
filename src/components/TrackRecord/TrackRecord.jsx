import React from "react";
import "./TrackRecord.css";
import { FaUsers, FaClock, FaPassport } from "react-icons/fa";

const stats = [
  { id: 1, number: "5000+", label: "Happy Students", icon: <FaUsers size={45} /> },
  { id: 2, number: "5+", label: "Years of Experience", icon: <FaClock size={45} /> },
  { id: 3, number: "90%", label: "Visa Success Rate", icon: <FaPassport size={45} /> },
];

export default function TrackRecord() {
  return (
    <section className="track-section">
      <h2 className="track-section-title fade-in">Our Track Record</h2>
      <p className="track-subtitle fade-in">
        Thousands of students, top university partnerships, and years of trusted guidance.
      </p>

      <div className="track-grid">
        {stats.map((s, idx) => (
          <div
            key={s.id}
            className="track-card fade-in"
            style={{ animationDelay: `${0.1 * idx}s` }}
          >
            <div className="track-icon">{s.icon}</div>
            <div className="track-stat-number">{s.number}</div>
            <div className="track-stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
