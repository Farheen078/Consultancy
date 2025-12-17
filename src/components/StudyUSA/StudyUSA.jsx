import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./StudyUSA.css";
import usaFlag from "../../assets/home/usa.png";
import { FaHome, FaArrowRight } from "react-icons/fa";
import { db } from "../../firebase-config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function StudyUSA() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    programType: "",
    priority: "medium", // Priority field added
    interest: "Study in USA",
    source: "usa-page",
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
        priority: formData.priority || "medium", // Priority included
        interest: "Study in USA",
        source: "usa-page",
        sourceDetails: "Study in USA Page Form Submission",
        status: "new",
        adminNotes: "",
        replies: [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        readAt: null,
        repliedAt: null
      };

      await addDoc(contactsRef, contactData);
      
      console.log("✅ USA Form submitted to Firebase:", contactData);
      setSubmitted(true);
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
        programType: "",
        priority: "medium",
        interest: "Study in USA",
        source: "usa-page",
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
    <div className="usa-study-page">

      {/* TOP HERO SECTION */}
      <div className="usa-study-banner">
        <div className="usa-overlay"></div>
        <div className="usa-banner-content">
          <h1>Study In USA</h1>
          <div className="usa-breadcrumb">
            <Link to="/" className="usa-home-link">
              <FaHome /> Home
            </Link>
            <span>•</span>
            <strong>Study In USA</strong>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT BOX */}
      <div className="usa-content-box">
        
        {/* FLAG AND HEADER */}
        <div className="usa-header-section">
          <img src={usaFlag} alt="USA Flag" className="usa-flag-image" />
          <div className="usa-header-text">
            <h2>Why Choose USA for Your Higher Studies?</h2>
            <p>The land of dream fulfillment with cutting-edge education</p>
          </div>
        </div>

        {/* CONTENT SECTIONS */}
        <div className="usa-content-sections">
          
          <div className="usa-section">
            <p>
              USA is talked of as the land of dream fulfillment, of cutting edge quality, of mega bucks 
              and of life as you want it to be. Whatever you have heard about the U.S., it's true. 
              Getting an education there is probably the simplest and most reputable way of being 
              part of the great American dream.
            </p>
          </div>

          <div className="usa-section">
            <p>
              US education is eminently affordable, if done the right way. Unlike other parts of the world, 
              where self-funding is the only way to pay for your education, 
              <strong> the US education system offers an array of scholarships and loans</strong> besides 
              earn-as-you-learn opportunities.
            </p>
          </div>

          <div className="usa-section">
            <h3>Eligibility Criteria</h3>
            
            <div className="usa-programs">
              <div className="usa-program-card">
                <h4>Undergraduate Programs</h4>
                <p>(BS, BE, BA etc.)</p>
                <ul>
                  <li>Minimum 12 years of formal education</li>
                  <li>Class 12th examination or junior college qualification</li>
                  <li>SAT test scores required</li>
                </ul>
              </div>
              
              <div className="usa-program-card">
                <h4>Graduate Programs</h4>
                <p>(MS, MA, MBA etc.)</p>
                <ul>
                  <li>16 years of formal education minimum</li>
                  <li>4-year Bachelor's degree equivalent</li>
                  <li>GRE/GMAT scores required</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="usa-section">
            <h3>Standardized Tests Required</h3>
            <div className="usa-tests-grid">
              <div className="usa-test-item">
                <span>📝</span>
                <div>
                  <strong>TOEFL</strong>
                  <p>550 (Paper) / 220 (Computer) minimum for graduate courses</p>
                </div>
              </div>
              <div className="usa-test-item">
                <span>🎓</span>
                <div>
                  <strong>GRE</strong>
                  <p>For Master's programs in most fields</p>
                </div>
              </div>
              <div className="usa-test-item">
                <span>💼</span>
                <div>
                  <strong>GMAT</strong>
                  <p>For MBA and Business programs</p>
                </div>
              </div>
              <div className="usa-test-item">
                <span>📚</span>
                <div>
                  <strong>SAT</strong>
                  <p>For undergraduate admissions</p>
                </div>
              </div>
            </div>
          </div>

          <div className="usa-section">
            <h3>Why Choose USA?</h3>
            <div className="usa-benefits-grid">
              <div className="usa-benefit">
                <span>🎯</span>
                <p>Land of dream fulfillment</p>
              </div>
              <div className="usa-benefit">
                <span>💡</span>
                <p>Cutting-edge quality education</p>
              </div>
              <div className="usa-benefit">
                <span>💰</span>
                <p>Scholarships and financial aid available</p>
              </div>
              <div className="usa-benefit">
                <span>💼</span>
                <p>Earn-as-you-learn opportunities</p>
              </div>
              <div className="usa-benefit">
                <span>🌎</span>
                <p>Global recognition of degrees</p>
              </div>
              <div className="usa-benefit">
                <span>🚀</span>
                <p>Pathway to American dream</p>
              </div>
            </div>
          </div>

          <div className="usa-section">
            <h3>Popular Fields of Study</h3>
            <div className="usa-courses-grid">
              <div className="usa-course">Computer Science</div>
              <div className="usa-course">Business Administration (MBA)</div>
              <div className="usa-course">Engineering</div>
              <div className="usa-course">Data Science</div>
              <div className="usa-course">Medicine & Healthcare</div>
              <div className="usa-course">Liberal Arts</div>
            </div>
          </div>

          <div className="usa-cta-section">
            <h3>Ready for the American Dream?</h3>
            <p>
              The USA offers unparalleled educational opportunities with access to world-class faculty, 
              advanced research facilities, and strong career networks. With proper guidance, 
              <strong> US education is affordable and accessible</strong> to international students.
            </p>
          </div>

        </div>

        {/* CONTACT FORM - COMPLETE WITH ALL FIELDS */}
        <div className="usa-contact-section">
          <div className="usa-form-container">
            <h3>Interested in studying in USA?</h3>
            <p>Fill in your details for free consultation!</p>
            
            {submitted && (
              <div className="usa-success-message">
                ✅ Thank you! Your inquiry has been submitted. Our team will contact you shortly.
              </div>
            )}
            
            <form className="usa-simple-form" onSubmit={handleSubmit}>
              {/* Basic Information */}
              <div className="usa-form-group">
                <input 
                  type="text" 
                  name="name"
                  placeholder="Full Name *" 
                  required 
                  value={formData.name}
                  onChange={handleChange}
                  className="usa-form-input"
                />
              </div>
              
              <div className="usa-form-group">
                <input 
                  type="email" 
                  name="email"
                  placeholder="Email Address *" 
                  required 
                  value={formData.email}
                  onChange={handleChange}
                  className="usa-form-input"
                />
              </div>
              
              <div className="usa-form-group">
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="Phone Number *" 
                  required 
                  value={formData.phone}
                  onChange={handleChange}
                  className="usa-form-input"
                />
              </div>
              
              {/* Program Type Field */}
              <div className="usa-form-group">
                <select 
                  name="programType"
                  className="usa-form-select"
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
              
              {/* Priority Field - Added */}
              <div className="usa-form-group">
                <select 
                  name="priority"
                  className="usa-form-select"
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
              <div className="usa-form-group">
                <textarea 
                  name="message"
                  placeholder="Your Message (Optional)" 
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="usa-form-textarea"
                ></textarea>
              </div>
              
              {/* Hidden Fields for Admin Panel */}
              <input type="hidden" name="interest" value="Study in USA" />
              <input type="hidden" name="source" value="usa-page" />
              <input type="hidden" name="status" value="new" />
              
              {/* Submit Button */}
              <div className="usa-form-group">
                <button 
                  type="submit" 
                  className="usa-submit-btn"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="usa-spinner"></span> Processing...
                    </>
                  ) : (
                    <>
                      Get Free Consultation <FaArrowRight />
                    </>
                  )}
                </button>
              </div>
              
              {/* Privacy Note */}
              <p className="usa-form-note">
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