import React, { useRef, useEffect, useState } from "react";
import "./OfferSection.css";
import offerImg from "../../assets/home/heroImage.png";

const features = [
  { id: 1, title: "Expert Counseling", desc: "Get guidance from certified counselors for better decisions." },
  { id: 2, title: "Top Countries", desc: "Study in USA, UK, Australia, Canada, Korea & more." },
  { id: 3, title: "Visa Assistance", desc: "Smooth and successful visa application processing." },
  { id: 4, title: "Test Preparation", desc: "IELTS, PTE & TOEFL classes by experienced instructors." }
];

export default function OfferSection() {
  const sectionRef = useRef();
  const [, setVisible] = useState(false);
  const [animatedCards, setAnimatedCards] = useState([]);
  const [lastScrollDirection, setLastScrollDirection] = useState('down');

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setLastScrollDirection(currentScrollY > lastScrollY ? 'down' : 'up');
      lastScrollY = currentScrollY;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          // Animate cards based on scroll direction
          if (lastScrollDirection === 'down') {
            // Normal order: top to bottom
            features.forEach((_, index) => {
              setTimeout(() => {
                setAnimatedCards(prev => [...prev, index]);
              }, index * 500);
            });
          } else {
            // Reverse order: bottom to top
            features.forEach((_, index) => {
              setTimeout(() => {
                setAnimatedCards(prev => [...prev, features.length - 1 - index]);
              }, index * 500);
            });
          }
        } else {
          // Only reset when completely out of view
          if (entry.intersectionRatio === 0) {
            setVisible(false);
            setAnimatedCards([]);
          }
        }
      },
      { 
        threshold: [0, 0.1, 0.3, 0.5, 0.7, 0.9, 1],
        rootMargin: '0px 0px -100px 0px'
      }
    );

    window.addEventListener('scroll', handleScroll);
    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollDirection]);

  return (
    <section className="offer-section" ref={sectionRef}>
      <div className="offer-container">
        {/* LEFT CONTENT */}
        <div className="offer-content">
          <h2 className="offer-title">Why Choose SDC?</h2>
          <p className="offer-text">
            We guide students toward the right study destination with genuine counseling, career-oriented advice, 
            and complete visa support. Thousands of students trust SDC for shaping their future abroad.
          </p>

          <div className="offer-grid">
            {features.map((f, index) => (
              <div
                key={f.id}
                className={`offer-card ${animatedCards.includes(index) ? "slide-in-left" : ""}`}
                style={{ 
                  animationDelay: `${index * 0.2}s`,
                  opacity: animatedCards.includes(index) ? 1 : 0,
                  transform: animatedCards.includes(index) ? 'translateX(0)' : 'translateX(-60px)'
                }}
              >
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="offer-image">
          <img src={offerImg} alt="Study Abroad" />
        </div>
      </div>
    </section>
  );
}