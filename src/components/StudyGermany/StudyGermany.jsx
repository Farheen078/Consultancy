import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./StudyGermany.css";
import germanyFlag from "../../assets/home/germany.png";
import { FaHome, FaArrowRight } from "react-icons/fa";
import { db } from "../../firebase-config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function StudyGermany() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    programType: "",
    priority: "medium",
    interest: "Study in Germany",
    source: "germany-page",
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
        interest: "Study in Germany",
        source: "germany-page",
        sourceDetails: "Study in Germany Page Form Submission",
        status: "new",
        adminNotes: "",
        replies: [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        readAt: null,
        repliedAt: null
      };

      await addDoc(contactsRef, contactData);
      
      console.log("✅ Germany Form submitted to Firebase:", contactData);
      setSubmitted(true);
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
        programType: "",
        priority: "medium",
        interest: "Study in Germany",
        source: "germany-page",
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
    <div className="germany-page">

      {/* TOP HERO SECTION */}
      <div className="germany-top-banner">
        <div className="germany-overlay"></div>
        <div className="germany-banner-content">
          <h1>Study In Germany</h1>
          <div className="germany-breadcrumb">
            <Link to="/" className="home-link">
              <FaHome /> Home
            </Link>
            <span>•</span>
            <strong>Study In Germany</strong>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT BOX */}
      <div className="germany-content-box">
        
        {/* FLAG AND HEADER */}
        <div className="germany-header-section">
          <img src={germanyFlag} alt="Germany Flag" className="germany-flag-image" />
          <div className="germany-header-text">
            <h2>Why Choose Germany for Your Higher Studies?</h2>
            <p>World-class education with excellent opportunities</p>
          </div>
        </div>

        {/* CONTENT SECTIONS */}
        <div className="germany-content-sections">
          
          <div className="germany-section">
            <p>
              Germany is one of the world's most prestigious education destinations—famous for its 
              <strong> world-ranked universities, tuition-free education, and innovative research culture. </strong>
              Students gain practical knowledge and career-focused learning.
            </p>
          </div>

          <div className="germany-section">
            <p>
              With more than <strong>400+ public universities</strong>, Germany offers programs in Engineering, IT,
              Business, Health Sciences, Social Sciences, and many more, all recognized worldwide.
            </p>
          </div>

          <div className="germany-section">
            <h3>Entry Requirements</h3>
            <p>
              Students from non-EU countries may need to complete <strong>Studienkolleg</strong> before Bachelor's degree.
              Master's programs available in both English and German.
            </p>
            <div className="germany-requirements">
              <div className="germany-req-item">
                <span>📝</span>
                <div>
                  <strong>English Programs</strong>
                  <p>IELTS / TOEFL required</p>
                </div>
              </div>
              <div className="germany-req-item">
                <span>📝</span>
                <div>
                  <strong>German Programs</strong>
                  <p>DSH or TestDaF required</p>
                </div>
              </div>
            </div>
          </div>

          <div className="germany-section">
            <h3>Why Choose Germany?</h3>
            <div className="germany-benefits-grid">
              <div className="germany-benefit">
                <span>🎓</span>
                <p>Tuition-free public universities</p>
              </div>
              <div className="germany-benefit">
                <span>🌍</span>
                <p>Globally recognized degrees</p>
              </div>
              <div className="germany-benefit">
                <span>💼</span>
                <p>Excellent job opportunities</p>
              </div>
              <div className="germany-benefit">
                <span>🏡</span>
                <p>Affordable living cost</p>
              </div>
              <div className="germany-benefit">
                <span>🛡️</span>
                <p>Safe and developed country</p>
              </div>
              <div className="germany-benefit">
                <span>🚆</span>
                <p>Cheap student transportation</p>
              </div>
            </div>
          </div>

          <div className="germany-section final-cta">
            <h3>Is Germany Right for You?</h3>
            <p>
              If you want high-quality education with strong job opportunities and affordable lifestyle, 
              Germany is one of the <strong>best choices for international students.</strong>
            </p>
          </div>

        </div>

        {/* CONTACT FORM - COMPLETE WITH ALL FIELDS */}
        <div className="germany-contact-form-section">
          <div className="germany-form-container">
            <h3>Interested in studying in Germany?</h3>
            <p>Fill in your details and we'll call you back!</p>
            
            {submitted && (
              <div className="germany-success-message">
                ✅ Thank you! Your inquiry has been submitted. Our team will contact you shortly.
              </div>
            )}
            
            <form className="germany-simple-form" onSubmit={handleSubmit}>
              {/* Basic Information */}
              <div className="germany-form-group">
                <input 
                  type="text" 
                  name="name"
                  placeholder="Full Name *" 
                  required 
                  value={formData.name}
                  onChange={handleChange}
                  className="germany-form-input"
                />
              </div>
              
              <div className="germany-form-group">
                <input 
                  type="email" 
                  name="email"
                  placeholder="Email Address *" 
                  required 
                  value={formData.email}
                  onChange={handleChange}
                  className="germany-form-input"
                />
              </div>
              
              <div className="germany-form-group">
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="Phone Number *" 
                  required 
                  value={formData.phone}
                  onChange={handleChange}
                  className="germany-form-input"
                />
              </div>
              
              {/* Program Type Field */}
              <div className="germany-form-group">
                <select 
                  name="programType"
                  className="germany-form-select"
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
              <div className="germany-form-group">
                <select 
                  name="priority"
                  className="germany-form-select"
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
              <div className="germany-form-group">
                <textarea 
                  name="message"
                  placeholder="Your Message (Optional)" 
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="germany-form-textarea"
                ></textarea>
              </div>
              
              {/* Hidden Fields for Admin Panel */}
              <input type="hidden" name="interest" value="Study in Germany" />
              <input type="hidden" name="source" value="germany-page" />
              <input type="hidden" name="status" value="new" />
              
              {/* Submit Button */}
              <div className="germany-form-group">
                <button 
                  type="submit" 
                  className="germany-submit-btn"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="germany-spinner"></span> Processing...
                    </>
                  ) : (
                    <>
                      Submit Your Request <FaArrowRight />
                    </>
                  )}
                </button>
              </div>
              
              {/* Privacy Note */}
              <p className="germany-form-note">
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