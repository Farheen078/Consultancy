import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./StudyAustralia.css";
import australiaFlag from "../../assets/home/australia.png";
import { FaHome, FaArrowRight } from "react-icons/fa";
import { db } from "../../firebase-config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function StudyAustralia() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    programType: "",
    priority: "medium",
    interest: "Study in Australia",
    source: "australia-page",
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
        interest: "Study in Australia",
        source: "australia-page",
        sourceDetails: "Study in Australia Page Form Submission",
        status: "new",
        adminNotes: "",
        replies: [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        readAt: null,
        repliedAt: null
      };

      await addDoc(contactsRef, contactData);
      
      console.log("✅ Australia Form submitted to Firebase:", contactData);
      setSubmitted(true);
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
        programType: "",
        priority: "medium",
        interest: "Study in Australia",
        source: "australia-page",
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
    <div className="australia-page">

      {/* TOP HERO SECTION */}
      <div className="australia-top-banner">
        <div className="overlay"></div>
        <div className="banner-content">
          <h1>Study In Australia</h1>
          <div className="breadcrumb">
            <Link to="/" className="home-link">
              <FaHome /> Home
            </Link>
            <span>•</span>
            <strong>Study In Australia</strong>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT BOX */}
      <div className="content-box">
        
        {/* FLAG AND HEADER */}
        <div className="header-section">
          <img src={australiaFlag} alt="Australia Flag" className="aus-flag-image" />
          <div className="header-text">
            <h2>Why Choose Australia for Your Higher Studies?</h2>
            <p>World-class education in a vibrant multicultural environment</p>
          </div>
        </div>

        {/* CONTENT SECTIONS */}
        <div className="content-sections">
          
          <div className="section">
            <p>
              Australia is growing up quickly as a popular study destination among students around the world. 
              Most students go to Australia to study in the vocational education and training system and at university level.
            </p>
          </div>

          <div className="section">
            <p>
              With <strong>43 universities</strong> including world-ranked institutions, Australia offers diverse programs 
              in Business, Engineering, Healthcare, IT, and Creative Arts with strong industry connections.
            </p>
          </div>

          <div className="section">
            <h3>Popular Fields of Study</h3>
            <p>
              The most popular fields of study are <strong>Business and Management, Information Technology, Engineering, 
              and Tourism and Hospitality.</strong> Students are increasingly studying in a wide range of disciplines at Australian institutions.
            </p>
          </div>

          <div className="section">
            <h3>Entry Requirements</h3>
            <p>
              International students need to meet academic and English language requirements. 
              Most universities accept various English proficiency tests for admission.
            </p>
            <div className="requirements">
              <div className="req-item">
                <span>📝</span>
                <div>
                  <strong>English Requirements</strong>
                  <p>IELTS: 6.0-6.5 or equivalent</p>
                </div>
              </div>
              <div className="req-item">
                <span>🎓</span>
                <div>
                  <strong>Academic Requirements</strong>
                  <p>12+ years of education for Bachelor's</p>
                </div>
              </div>
            </div>
          </div>

          <div className="section">
            <h3>Work Opportunities for Students</h3>
            <p>
              In Australia, international students can apply for permission to work. 
              <strong> Students are permitted to work 20 hours per week</strong> and full-time during vacations. 
              For Masters or Doctorate courses, students are permitted to work unlimited hours.
            </p>
          </div>

          <div className="section">
            <h3>Why Choose Australia?</h3>
            <div className="benefits-grid">
              <div className="benefit">
                <span>🏫</span>
                <p>Quality in Education</p>
              </div>
              <div className="benefit">
                <span>💼</span>
                <p>Good employment potential after course completion</p>
              </div>
              <div className="benefit">
                <span>🌏</span>
                <p>Multicultural environment</p>
              </div>
              <div className="benefit">
                <span>🛡️</span>
                <p>Safe and welcoming country</p>
              </div>
              <div className="benefit">
                <span>🎯</span>
                <p>English as Second Language programs</p>
              </div>
              <div className="benefit">
                <span>💻</span>
                <p>Advanced Information Technology</p>
              </div>
            </div>
          </div>

          <div className="section">
            <h3>Popular Courses</h3>
            <div className="courses-list">
              <div className="course-item">Business & Management</div>
              <div className="course-item">Engineering & Technology</div>
              <div className="course-item">Information Technology</div>
              <div className="course-item">Healthcare & Medicine</div>
              <div className="course-item">Hospitality & Tourism</div>
              <div className="course-item">Creative Arts & Design</div>
            </div>
          </div>

          <div className="section final-cta">
            <h3>Ready to Study in Australia?</h3>
            <p>
              Australia's safe, multicultural and internationally recognized environment for further education, 
              innovative research-intensive culture and international rapport has made it a 
              <strong> leading provider of top quality education to international students</strong> from all over the world.
            </p>
          </div>

        </div>

        {/* CONTACT FORM - COMPLETE WITH ALL FIELDS */}
        <div className="contact-form-section">
          <div className="form-container">
            <h3>Interested in studying in Australia?</h3>
            <p>Fill in your details and we'll call you back!</p>
            
            {submitted && (
              <div className="success-message">
                ✅ Thank you! Your inquiry has been submitted. Our team will contact you shortly.
              </div>
            )}
            
            <form className="simple-form" onSubmit={handleSubmit}>
              {/* Basic Information */}
              <div className="form-group">
                <input 
                  type="text" 
                  name="name"
                  placeholder="Full Name *" 
                  required 
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <input 
                  type="email" 
                  name="email"
                  placeholder="Email Address *" 
                  required 
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="Phone Number *" 
                  required 
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              
              {/* Program Type Field */}
              <div className="form-group">
                <select 
                  name="programType"
                  className="form-select"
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
              <div className="form-group">
                <select 
                  name="priority"
                  className="form-select"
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
              <div className="form-group">
                <textarea 
                  name="message"
                  placeholder="Your Message (Optional)" 
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-textarea"
                ></textarea>
              </div>
              
              {/* Hidden Fields for Admin Panel */}
              <input type="hidden" name="interest" value="Study in Australia" />
              <input type="hidden" name="source" value="australia-page" />
              <input type="hidden" name="status" value="new" />
              
              {/* Submit Button */}
              <div className="form-group">
                <button 
                  type="submit" 
                  className="submit-btn"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner"></span> Processing...
                    </>
                  ) : (
                    <>
                      Submit Your Request <FaArrowRight />
                    </>
                  )}
                </button>
              </div>
              
              {/* Privacy Note */}
              <p className="form-note">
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