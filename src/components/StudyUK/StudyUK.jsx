import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./StudyUK.css";
import ukFlag from "../../assets/home/uk.png";
import { FaHome, FaArrowRight } from "react-icons/fa";
import { db } from "../../firebase-config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function StudyUK() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    programType: "",
    priority: "medium",
    interest: "Study in UK",
    source: "uk-page",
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
        interest: "Study in UK",
        source: "uk-page",
        sourceDetails: "Study in UK Page Form Submission",
        status: "new",
        adminNotes: "",
        replies: [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        readAt: null,
        repliedAt: null
      };

      await addDoc(contactsRef, contactData);
      
      console.log("✅ UK Form submitted to Firebase:", contactData);
      setSubmitted(true);
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
        programType: "",
        priority: "medium",
        interest: "Study in UK",
        source: "uk-page",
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
    <div className="uk-study-page">

      {/* TOP HERO SECTION */}
      <div className="uk-study-banner">
        <div className="uk-overlay"></div>
        <div className="uk-banner-content">
          <h1>Study In UK</h1>
          <div className="uk-breadcrumb">
            <Link to="/" className="uk-home-link">
              <FaHome /> Home
            </Link>
            <span>•</span>
            <strong>Study In UK</strong>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT BOX */}
      <div className="uk-content-box">
        
        {/* FLAG AND HEADER */}
        <div className="uk-header-section">
          <img src={ukFlag} alt="UK Flag" className="uk-flag-image" />
          <div className="uk-header-text">
            <h2>Why Choose UK for Your Higher Studies?</h2>
            <p>Home to world's oldest and most prestigious universities</p>
          </div>
        </div>

        {/* CONTENT SECTIONS */}
        <div className="uk-content-sections">
          
          <div className="uk-section">
            <p>
              UK qualifications are recognized by employers and organizations worldwide. 
              The UK education system has a reputation for <strong>quality standards at all levels</strong> with many institutions 
              considered to be among the best in the world for teaching and research.
            </p>
          </div>

          <div className="uk-section">
            <p>
              UK courses encourage independence, creativity and self-reliance: the kinds of qualities 
              that employers around the world are looking for.
            </p>
          </div>

          <div className="uk-section">
            <h3>Duration Advantage</h3>
            <div className="uk-duration-cards">
              <div className="uk-duration-card">
                <h4>Bachelor's Degree</h4>
                <p>3 years (not 4 as in many other countries)</p>
              </div>
              <div className="uk-duration-card">
                <h4>Master's Degree</h4>
                <p>1 year (not 2 as in many other countries)</p>
              </div>
            </div>
            <p className="uk-cost-note">
              <strong>Dramatically reduces your costs</strong> compared to other study destinations.
            </p>
          </div>

          <div className="uk-section">
            <h3>Key Benefits of Studying in UK</h3>
            <div className="uk-benefits-grid">
              <div className="uk-benefit">
                <span>🛡️</span>
                <p>Safe environment with established support services</p>
              </div>
              <div className="uk-benefit">
                <span>🏥</span>
                <p>Likely access to free healthcare</p>
              </div>
              <div className="uk-benefit">
                <span>💰</span>
                <p>Thousands of scholarship opportunities</p>
              </div>
              <div className="uk-benefit">
                <span>🎉</span>
                <p>Fun and friendly student culture</p>
              </div>
              <div className="uk-benefit">
                <span>💼</span>
                <p>Part-time work opportunities during studies</p>
              </div>
              <div className="uk-benefit">
                <span>🌍</span>
                <p>Base for exploring UK and mainland Europe</p>
              </div>
            </div>
          </div>

          <div className="uk-section">
            <h3>Choosing Your University</h3>
            <p>
              Before you choose your college of study in UK Higher Education, make sure you are fully aware 
              of what type of resources are on offer for International Students. Apart from the essential 
              college facilities such as a well stocked Academic Library and high-tech IT services, you will 
              also need to consider other resources such as lecturers and Academic Support.
            </p>
          </div>

          <div className="uk-section">
            <h3>Why UK Stands Out</h3>
            <div className="uk-features">
              <div className="uk-feature-item">
                <strong>🏆 One of the best education systems</strong>
                <p>Consistently ranked among world's best</p>
              </div>
              <div className="uk-feature-item">
                <strong>🌍 Renowned for global standards</strong>
                <p>International recognition of degrees</p>
              </div>
              <div className="uk-feature-item">
                <strong>💡 Modern learning environment</strong>
                <p>Cutting-edge teaching methods</p>
              </div>
              <div className="uk-feature-item">
                <strong>🎓 World-class universities</strong>
                <p>Home to Oxford, Cambridge and other top institutions</p>
              </div>
            </div>
          </div>

          <div className="uk-section">
            <h3>Work Opportunities</h3>
            <p>
              Opportunities for part-time and vacation work in the UK as well as organized work placements 
              at leading businesses as part of courses. Students can work up to 20 hours per week during 
              term time and full-time during vacations.
            </p>
          </div>

          <div className="uk-section">
            <h3>Popular Courses</h3>
            <div className="uk-courses-grid">
              <div className="uk-course">Business & Management</div>
              <div className="uk-course">Law & Legal Studies</div>
              <div className="uk-course">Medicine & Healthcare</div>
              <div className="uk-course">Engineering & Technology</div>
              <div className="uk-course">Arts & Humanities</div>
              <div className="uk-course">Computer Science</div>
            </div>
          </div>

          <div className="uk-cta-section">
            <h3>Experience Living in UK</h3>
            <p>
              Studying in UK offers the experience of living as part of a multicultural society. 
              It's an opportunity to explore historic parts of the UK and mainland Europe while 
              earning a <strong>globally recognized degree from prestigious institutions.</strong>
            </p>
          </div>

        </div>

        {/* CONTACT FORM - COMPLETE WITH ALL FIELDS */}
        <div className="uk-contact-section">
          <div className="uk-form-container">
            <h3>Interested in studying in UK?</h3>
            <p>Fill in your details for free UK education consultation!</p>
            
            {submitted && (
              <div className="uk-success-message">
                ✅ Thank you! Your inquiry has been submitted. Our team will contact you shortly.
              </div>
            )}
            
            <form className="uk-simple-form" onSubmit={handleSubmit}>
              {/* Basic Information */}
              <div className="uk-form-group">
                <input 
                  type="text" 
                  name="name"
                  placeholder="Full Name *" 
                  required 
                  value={formData.name}
                  onChange={handleChange}
                  className="uk-form-input"
                />
              </div>
              
              <div className="uk-form-group">
                <input 
                  type="email" 
                  name="email"
                  placeholder="Email Address *" 
                  required 
                  value={formData.email}
                  onChange={handleChange}
                  className="uk-form-input"
                />
              </div>
              
              <div className="uk-form-group">
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="Phone Number *" 
                  required 
                  value={formData.phone}
                  onChange={handleChange}
                  className="uk-form-input"
                />
              </div>
              
              {/* Program Type Field */}
              <div className="uk-form-group">
                <select 
                  name="programType"
                  className="uk-form-select"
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
              <div className="uk-form-group">
                <select 
                  name="priority"
                  className="uk-form-select"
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
              <div className="uk-form-group">
                <textarea 
                  name="message"
                  placeholder="Your Message (Optional)" 
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="uk-form-textarea"
                ></textarea>
              </div>
              
              {/* Hidden Fields for Admin Panel */}
              <input type="hidden" name="interest" value="Study in UK" />
              <input type="hidden" name="source" value="uk-page" />
              <input type="hidden" name="status" value="new" />
              
              {/* Submit Button */}
              <div className="uk-form-group">
                <button 
                  type="submit" 
                  className="uk-submit-btn"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="uk-spinner"></span> Processing...
                    </>
                  ) : (
                    <>
                      Get Free Consultation <FaArrowRight />
                    </>
                  )}
                </button>
              </div>
              
              {/* Privacy Note */}
              <p className="uk-form-note">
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