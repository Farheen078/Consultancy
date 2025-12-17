import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./StudyCanada.css";
import canadaFlag from "../../assets/home/canada.png";
import { FaHome, FaArrowRight } from "react-icons/fa";
import { db } from "../../firebase-config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function StudyCanada() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    programType: "",
    priority: "medium",
    interest: "Study in Canada",
    source: "canada-page",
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
        interest: "Study in Canada",
        source: "canada-page",
        sourceDetails: "Study in Canada Page Form Submission",
        status: "new",
        adminNotes: "",
        replies: [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        readAt: null,
        repliedAt: null
      };

      await addDoc(contactsRef, contactData);
      
      console.log("✅ Canada Form submitted to Firebase:", contactData);
      setSubmitted(true);
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
        programType: "",
        priority: "medium",
        interest: "Study in Canada",
        source: "canada-page",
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
    <div className="canada-study-page">

      {/* TOP HERO SECTION */}
      <div className="canada-study-banner">
        <div className="canada-overlay"></div>
        <div className="canada-banner-content">
          <h1>Study In Canada</h1>
          <div className="canada-breadcrumb">
            <Link to="/" className="canada-home-link">
              <FaHome /> Home
            </Link>
            <span>•</span>
            <strong>Study In Canada</strong>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT BOX */}
      <div className="canada-content-box">
        
        {/* FLAG AND HEADER */}
        <div className="canada-header-section">
          <img src={canadaFlag} alt="Canada Flag" className="canada-flag-image" />
          <div className="canada-header-text">
            <h2>Why Choose Canada for Your Higher Studies?</h2>
            <p>World-class education in a diverse and welcoming environment</p>
          </div>
        </div>

        {/* CONTENT SECTIONS */}
        <div className="canada-content-sections">
          
          <div className="canada-section">
            <p>
              Canada is one of the world's top education performers <strong>leading all other G8 countries</strong> 
              in per capita spending on education. Students score high on international tests reflecting 
              the dedication to quality education.
            </p>
          </div>

          <div className="canada-section">
            <h3>Canadian Education System</h3>
            <p>
              The Canadian education system covers elementary, secondary and post-secondary education. 
              Education in Canada is governed by each provincial and territorial government.
            </p>
            
            <div className="canada-education-levels">
              <div className="canada-edu-level">
                <h4>Elementary & Secondary</h4>
                <ul>
                  <li>12 years of free education (11 years in Quebec)</li>
                  <li>Compulsory education until age 15-18</li>
                  <li>Universal and free schooling</li>
                </ul>
              </div>
              
              <div className="canada-edu-level">
                <h4>Post-Secondary</h4>
                <ul>
                  <li>Career colleges (vocational schools)</li>
                  <li>Community colleges</li>
                  <li>Universities and graduate schools</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="canada-section">
            <h3>University Degree Levels</h3>
            <div className="canada-degree-levels">
              <div className="canada-degree">
                <h4>Bachelor's Degree</h4>
                <ul>
                  <li>3-4 years of full-time study</li>
                  <li>General or specialized programs</li>
                  <li>Honours degree available (additional year)</li>
                </ul>
              </div>
              
              <div className="canada-degree">
                <h4>Master's Degree</h4>
                <ul>
                  <li>1-2 years after Bachelor's</li>
                  <li>Course-based or research-based</li>
                  <li>Advanced specialization</li>
                </ul>
              </div>
              
              <div className="canada-degree">
                <h4>Doctoral Degree</h4>
                <ul>
                  <li>3-6 years of research</li>
                  <li>Original contribution to field</li>
                  <li>Dissertation required</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="canada-section">
            <h3>Admission Requirements</h3>
            <p>
              Successful completion of secondary school program (or two-year Cégep program in Quebec) 
              is the normal prerequisite for admission to undergraduate study.
            </p>
            <div className="canada-admission-grid">
              <div className="canada-admission-item">
                <span>📝</span>
                <div>
                  <strong>Undergraduate</strong>
                  <p>High school diploma with good grades</p>
                </div>
              </div>
              <div className="canada-admission-item">
                <span>🎓</span>
                <div>
                  <strong>Graduate</strong>
                  <p>Bachelor's degree with required GPA</p>
                </div>
              </div>
              <div className="canada-admission-item">
                <span>🌐</span>
                <div>
                  <strong>English Proficiency</strong>
                  <p>IELTS/TOEFL scores required</p>
                </div>
              </div>
              <div className="canada-admission-item">
                <span>📄</span>
                <div>
                  <strong>Documents</strong>
                  <p>Academic transcripts, SOP, LORs</p>
                </div>
              </div>
            </div>
          </div>

          <div className="canada-section">
            <h3>Top Universities & Colleges</h3>
            <div className="canada-universities-grid">
              <div className="canada-university">
                <strong>University of British Columbia</strong>
                <p>Vancouver, BC - Top ranked research university</p>
              </div>
              <div className="canada-university">
                <strong>Conestoga College</strong>
                <p>Toronto, ON - Excellent career-focused programs</p>
              </div>
              <div className="canada-university">
                <strong>Northern Lights College</strong>
                <p>Vancouver, BC - Quality vocational education</p>
              </div>
              <div className="canada-university">
                <strong>Okanagan College</strong>
                <p>Vancouver, BC - Diverse program offerings</p>
              </div>
              <div className="canada-university">
                <strong>Trinity Western University</strong>
                <p>Private Christian university with strong academics</p>
              </div>
            </div>
          </div>

          <div className="canada-section">
            <h3>Why Choose Canada?</h3>
            <div className="canada-benefits-grid">
              <div className="canada-benefit">
                <span>🏆</span>
                <p>Top education performer among G8 countries</p>
              </div>
              <div className="canada-benefit">
                <span>💰</span>
                <p>High per capita spending on education</p>
              </div>
              <div className="canada-benefit">
                <span>🌎</span>
                <p>Multicultural and welcoming society</p>
              </div>
              <div className="canada-benefit">
                <span>🎯</span>
                <p>High student performance in international tests</p>
              </div>
              <div className="canada-benefit">
                <span>💼</span>
                <p>Post-graduation work permit opportunities</p>
              </div>
              <div className="canada-benefit">
                <span>🛡️</span>
                <p>Safe and high quality of life</p>
              </div>
            </div>
          </div>

          <div className="canada-section">
            <h3>Popular Programs</h3>
            <div className="canada-courses-grid">
              <div className="canada-course">Computer Science & IT</div>
              <div className="canada-course">Business Administration</div>
              <div className="canada-course">Engineering</div>
              <div className="canada-course">Healthcare & Nursing</div>
              <div className="canada-course">Hospitality Management</div>
              <div className="canada-course">Environmental Science</div>
            </div>
          </div>

          <div className="canada-cta-section">
            <h3>Ready to Study in Canada?</h3>
            <p>
              Canada offers <strong>world-class education, diverse cultural experiences, and excellent 
              post-graduation opportunities.</strong> With its commitment to quality education and welcoming 
              environment, Canada is an ideal destination for international students.
            </p>
          </div>

        </div>

        {/* CONTACT FORM - COMPLETE WITH ALL FIELDS */}
        <div className="canada-contact-section">
          <div className="canada-form-container">
            <h3>Interested in studying in Canada?</h3>
            <p>Fill in your details for free Canada education consultation!</p>
            
            {submitted && (
              <div className="canada-success-message">
                ✅ Thank you! Your inquiry has been submitted. Our team will contact you shortly.
              </div>
            )}
            
            <form className="canada-simple-form" onSubmit={handleSubmit}>
              {/* Basic Information */}
              <div className="canada-form-group">
                <input 
                  type="text" 
                  name="name"
                  placeholder="Full Name *" 
                  required 
                  value={formData.name}
                  onChange={handleChange}
                  className="canada-form-input"
                />
              </div>
              
              <div className="canada-form-group">
                <input 
                  type="email" 
                  name="email"
                  placeholder="Email Address *" 
                  required 
                  value={formData.email}
                  onChange={handleChange}
                  className="canada-form-input"
                />
              </div>
              
              <div className="canada-form-group">
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="Phone Number *" 
                  required 
                  value={formData.phone}
                  onChange={handleChange}
                  className="canada-form-input"
                />
              </div>
              
              {/* Program Type Field */}
              <div className="canada-form-group">
                <select 
                  name="programType"
                  className="canada-form-select"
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
              <div className="canada-form-group">
                <select 
                  name="priority"
                  className="canada-form-select"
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
              <div className="canada-form-group">
                <textarea 
                  name="message"
                  placeholder="Your Message (Optional)" 
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="canada-form-textarea"
                ></textarea>
              </div>
              
              {/* Hidden Fields for Admin Panel */}
              <input type="hidden" name="interest" value="Study in Canada" />
              <input type="hidden" name="source" value="canada-page" />
              <input type="hidden" name="status" value="new" />
              
              {/* Submit Button */}
              <div className="canada-form-group">
                <button 
                  type="submit" 
                  className="canada-submit-btn"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="canada-spinner"></span> Processing...
                    </>
                  ) : (
                    <>
                      Get Free Consultation <FaArrowRight />
                    </>
                  )}
                </button>
              </div>
              
              {/* Privacy Note */}
              <p className="canada-form-note">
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