// src/components/Testimonials/Testimonials.jsx - UPDATED
import React, { useState, useEffect } from 'react';
import { db } from '../../firebase-config';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import './Testimonials.css';

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const testimonialsRef = collection(db, 'testimonials');
        const q = query(testimonialsRef, orderBy('order', 'asc'));
        const querySnapshot = await getDocs(q);
        
        const testimonialsList = [];
        querySnapshot.forEach((doc) => {
          testimonialsList.push({
            id: doc.id,
            ...doc.data()
          });
        });
        
        setTestimonials(testimonialsList);
      } catch (error) {
        console.error('Error fetching testimonials:', error);
        // Fallback to static data if Firestore fails
        setTestimonials([
          {
            id: 1,
            name: "Sita K.",
            role: "Masters - UK",
            quote: "SDC helped me every step of the way. Their counselling and documentation support were excellent.",
            image: null
          },
          {
            id: 2,
            name: "Rahul P.",
            role: "Visa Success",
            quote: "Quick, professional, and supportive. I got my visa within expected timelines.",
            image: null
          },
          {
            id: 3,
            name: "Anika T.",
            role: "IELTS Topper",
            quote: "The IELTS coaching was thorough and personalised. I improved my score dramatically.",
            image: null
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  if (loading) {
    return (
      <section className="testimonials-section">
        <h2 className="testimonial-section-title">What Our Clients Say</h2>
        <div className="testimonial-box">
          <div className="testimonial-card">
            <div className="testimonial-header">
              <div className="testimonial-client-info">
                <div className="testimonial-client-text">
                  <p>Loading testimonials...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="testimonials-section">
      <h2 className="testimonial-section-title fade-in">What Our Clients Say</h2>

      <div className="testimonial-box">
        {testimonials.map((t, idx) => (
          <div
            key={t.id}
            className="testimonial-card fade-in"
            style={{ animationDelay: `${0.1 * idx}s` }}
          >
            {/* Image and Name in same row */}
            <div className="testimonial-header">
              <div className="testimonial-client-info">
                {t.image ? (
                  <img 
                    src={t.image} 
                    alt={t.name}
                    className="testimonial-client-image"
                  />
                ) : (
                  <div className="testimonial-client-avatar">
                    {t.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="testimonial-client-text">
                  <p className="testimonial-client-name">{t.name}</p>
                  <span className="testimonial-client-role">{t.role}</span>
                </div>
              </div>
            </div>

            <p className="testimonial-quote">"{t.quote}"</p>
          </div>
        ))}
      </div>
    </section>
  );
}