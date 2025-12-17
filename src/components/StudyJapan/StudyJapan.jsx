import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./StudyJapan.css";
import japanFlag from "../../assets/home/Japan.png";
import { FaHome, FaArrowRight } from "react-icons/fa";
import { db } from "../../firebase-config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function StudyJapan() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    programType: "",
    priority: "medium",
    interest: "Study in Japan",
    source: "japan-page",
    status: "new",
    adminNotes: "",
    replies: []
  });
  
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const contactsRef = collection(db, 'contacts');
      const contactData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message || "No message provided",
        programType: formData.programType || "Not specified",
        priority: formData.priority || "medium",
        interest: "Study in Japan",
        source: "japan-page",
        sourceDetails: "Study in Japan Page Form Submission",
        status: "new",
        adminNotes: "",
        replies: [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        readAt: null,
        repliedAt: null
      };

      await addDoc(contactsRef, contactData);
      
      console.log("✅ Japan Form submitted to Firebase:", contactData);
      setSubmitted(true);
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
        programType: "",
        priority: "medium",
        interest: "Study in Japan",
        source: "japan-page",
        status: "new",
        adminNotes: "",
        replies: []
      });

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);

    } catch (error) {
      console.error("❌ Error submitting form:", error);
      alert("Failed to submit form. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="japan-study-page">

      {/* TOP HERO SECTION */}
      <div className="japan-study-banner">
        <div className="japan-overlay"></div>
        <div className="japan-banner-content">
          <h1>Study In Japan</h1>
          <div className="japan-breadcrumb">
            <Link to="/" className="japan-home-link">
              <FaHome /> Home
            </Link>
            <span>•</span>
            <strong>Study In Japan</strong>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT BOX */}
      <div className="japan-content-box">
        
        {/* FLAG AND HEADER */}
        <div className="japan-header-section">
          <img src={japanFlag} alt="Japan Flag" className="japan-flag-image" />
          <div className="japan-header-text">
            <h2>Why Choose Japan for Your Higher Studies?</h2>
            <p>A land of innovation, technology, and rich cultural heritage</p>
          </div>
        </div>

        {/* CONTENT SECTIONS */}
        <div className="japan-content-sections">
          
          <div className="japan-section">
            <p>
              Japan is an island nation in East Asia, located in the Pacific Ocean. 
              It's a country that perfectly blends <strong>ancient traditions with cutting-edge technology</strong>, 
              making it a unique destination for international students.
            </p>
          </div>

          <div className="japan-section">
            <h3>About Japan</h3>
            <div className="japan-info-grid">
              <div className="japan-info-item">
                <strong>Capital:</strong> Tokyo
              </div>
              <div className="japan-info-item">
                <strong>Official Language:</strong> Japanese
              </div>
              <div className="japan-info-item">
                <strong>Government:</strong> Constitutional Monarchy
              </div>
              <div className="japan-info-item">
                <strong>Population:</strong> 127.8 million (approx.)
              </div>
              <div className="japan-info-item">
                <strong>GDP:</strong> $5.87 trillion
              </div>
              <div className="japan-info-item">
                <strong>Currency:</strong> Japanese Yen (¥)
              </div>
            </div>
          </div>

          <div className="japan-section">
            <h3>Geographical Location</h3>
            <p>
              Japan lies to the east of the Sea of Japan, China, North Korea, South Korea and Russia, 
              stretching from the Sea of Okhotsk in the north to the East China Sea and Taiwan in the south.
            </p>
          </div>

          <div className="japan-section">
            <h3>Education System in Japan</h3>
            <p>
              Japan's education system is known for its <strong>high academic standards, discipline, and innovation.</strong> 
              Japanese universities are renowned for research in technology, engineering, robotics, and sciences.
            </p>
            <div className="japan-edu-features">
              <div className="japan-edu-feature">
                <span>🎓</span>
                <div>
                  <strong>World-Class Universities</strong>
                  <p>Tokyo University, Kyoto University, Osaka University</p>
                </div>
              </div>
              <div className="japan-edu-feature">
                <span>💡</span>
                <div>
                  <strong>Innovation & Research</strong>
                  <p>Leading in robotics, electronics, and automotive technology</p>
                </div>
              </div>
            </div>
          </div>

          <div className="japan-section">
            <h3>Language Requirements</h3>
            <p>
              While many graduate programs are offered in English, learning Japanese is highly beneficial 
              for daily life and career opportunities in Japan.
            </p>
            <div className="japan-language-cards">
              <div className="japan-language-card">
                <h4>Japanese Programs</h4>
                <p>JLPT (Japanese Language Proficiency Test) required</p>
                <p><strong>Level N2 or N1 recommended</strong></p>
              </div>
              <div className="japan-language-card">
                <h4>English Programs</h4>
                <p>TOEFL or IELTS scores accepted</p>
                <p><strong>English proficiency test required</strong></p>
              </div>
            </div>
          </div>

          <div className="japan-section">
            <h3>Why Choose Japan?</h3>
            <div className="japan-benefits-grid">
              <div className="japan-benefit">
                <span>🤖</span>
                <p>Global leader in technology and innovation</p>
              </div>
              <div className="japan-benefit">
                <span>🎌</span>
                <p>Unique blend of tradition and modernity</p>
              </div>
              <div className="japan-benefit">
                <span>🏫</span>
                <p>High-quality education system</p>
              </div>
              <div className="japan-benefit">
                <span>🛡️</span>
                <p>Safe and clean living environment</p>
              </div>
              <div className="japan-benefit">
                <span>💼</span>
                <p>Excellent career opportunities in tech</p>
              </div>
              <div className="japan-benefit">
                <span>🍜</span>
                <p>Rich cultural experience</p>
              </div>
            </div>
          </div>

          <div className="japan-section">
            <h3>Popular Fields of Study</h3>
            <div className="japan-courses-grid">
              <div className="japan-course">Robotics & AI</div>
              <div className="japan-course">Engineering</div>
              <div className="japan-course">Computer Science</div>
              <div className="japan-course">Business & Economics</div>
              <div className="japan-course">Anime & Game Design</div>
              <div className="japan-course">Japanese Language & Culture</div>
            </div>
          </div>

          <div className="japan-section">
            <h3>Scholarships for International Students</h3>
            <p>
              Japanese government and universities offer various scholarships including 
              <strong> MEXT (Monbukagakusho) Scholarship</strong> which covers tuition fees, 
              living expenses, and travel costs for international students.
            </p>
          </div>

          <div className="japan-cta-section">
            <h3>Experience Japan's Unique Culture</h3>
            <p>
              Studying in Japan offers more than just education—it's an opportunity to experience 
              <strong> a unique culture that balances ancient traditions with futuristic technology.</strong> 
              From cherry blossom viewing to bullet train travel, Japan offers unforgettable experiences.
            </p>
          </div>

        </div>

        {/* CONTACT FORM - COMPLETE WITH ALL FIELDS */}
        <div className="japan-contact-section">
          <div className="japan-form-container">
            <h3>Interested in studying in Japan?</h3>
            <p>Fill in your details for free Japan education consultation!</p>
            
            {submitted && (
              <div className="japan-success-message">
                ✅ Thank you! Your inquiry has been submitted. Our team will contact you shortly.
              </div>
            )}
            
            <form className="japan-simple-form" onSubmit={handleSubmit}>
              {/* Basic Information */}
              <div className="japan-form-group">
                <input 
                  type="text" 
                  name="name"
                  placeholder="Full Name *" 
                  required 
                  value={formData.name}
                  onChange={handleChange}
                  className="japan-form-input"
                />
              </div>
              
              <div className="japan-form-group">
                <input 
                  type="email" 
                  name="email"
                  placeholder="Email Address *" 
                  required 
                  value={formData.email}
                  onChange={handleChange}
                  className="japan-form-input"
                />
              </div>
              
              <div className="japan-form-group">
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="Phone Number *" 
                  required 
                  value={formData.phone}
                  onChange={handleChange}
                  className="japan-form-input"
                />
              </div>
              
              {/* Program Type Field */}
              <div className="japan-form-group">
                <select 
                  name="programType"
                  className="japan-form-select"
                  value={formData.programType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Program Type *</option>
                  <option value="Undergraduate (Bachelor's)">Undergraduate (Bachelor's)</option>
                  <option value="Graduate (Master's)">Graduate (Master's)</option>
                  <option value="MBA">MBA</option>
                  <option value="PhD/Doctorate">PhD/Doctorate</option>
                  <option value="Diploma/Certificate">Diploma/Certificate</option>
                  <option value="Language Course">Language Course</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              
              {/* Priority Field */}
              <div className="japan-form-group">
                <select 
                  name="priority"
                  className="japan-form-select"
                  value={formData.priority}
                  onChange={handleChange}
                >
                  <option value="low">Priority: Low</option>
                  <option value="medium">Priority: Medium</option>
                  <option value="high">Priority: High</option>
                  <option value="urgent">Priority: Urgent</option>
                </select>
              </div>
              
              {/* Message Field */}
              <div className="japan-form-group">
                <textarea 
                  name="message"
                  placeholder="Your Message (Optional)" 
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="japan-form-textarea"
                ></textarea>
              </div>
              
              {/* Hidden Fields for Admin Panel */}
              <input type="hidden" name="interest" value="Study in Japan" />
              <input type="hidden" name="source" value="japan-page" />
              <input type="hidden" name="status" value="new" />
              
              {/* Submit Button */}
              <div className="japan-form-group">
                <button 
                  type="submit" 
                  className="japan-submit-btn"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="japan-spinner"></span> Processing...
                    </>
                  ) : (
                    <>
                      Get Free Consultation <FaArrowRight />
                    </>
                  )}
                </button>
              </div>
              
              {/* Privacy Note */}
              <p className="japan-form-note">
                By submitting this form, you agree to our terms and privacy policy. 
                Your data will be stored securely and only used for counseling purposes.
              </p>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}