import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaHome, FaArrowRight } from "react-icons/fa";
import { db } from "../../firebase-config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import "./ContactUs.css";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    programType: "",
    priority: "medium",
    interest: "General Inquiry",
    source: "contact-page",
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
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        phone: formData.phone,
        message: formData.message || "No message provided",
        programType: formData.programType || "General Inquiry",
        priority: formData.priority || "medium",
        interest: "General Inquiry",
        source: "contact-page",
        sourceDetails: "Contact Us Page Form Submission",
        status: "new",
        adminNotes: "",
        replies: [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        readAt: null,
        repliedAt: null
      };

      await addDoc(contactsRef, contactData);
      
      console.log("✅ Contact Form submitted to Firebase:", contactData);
      setSubmitted(true);
      
      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
        programType: "",
        priority: "medium",
        interest: "General Inquiry",
        source: "contact-page",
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
    <div>
      {/* HERO SECTION */}
      <section className="contact-hero-section">
        <h1>Contact Us</h1>
        <div className="contact-breadcrumb">
          <Link to="/" className="contact-breadcrumb-link">
            <FaHome /> Home
          </Link>
          <span>/</span>
          <p>Contact Us</p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="contact-page-wrapper">
        <div className="contact-page-container">

          {/* LEFT INFO */}
          <div className="contact-info-box">
            <h3>Head Office</h3>
            <p>Baghbazar Opposite PK Campus</p>
            <p>Kathmandu, Nepal</p>
            <p><strong>Phone:</strong> +977 1 4247790</p>
            <p><strong>Mobile:</strong> 9841528578</p>
            <p><strong>Email:</strong> sdceducation2015@gmail.com</p>
            <p><strong>Skype:</strong> SDCEDUCATION</p>
            
            {/* Office Hours */}
            <div className="contact-office-hours">
              <h4>Office Hours</h4>
              <p>Sunday - Friday: 9:00 AM - 6:00 PM</p>
              <p>Saturday: 10:00 AM - 4:00 PM</p>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="contact-form-box">
            <h3>Send us a Message</h3>
            
            {submitted && (
              <div className="contact-success-message">
                ✅ Thank you! Your message has been submitted. Our team will contact you shortly.
              </div>
            )}
            
            <form onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <input 
                  type="text" 
                  name="firstName"
                  placeholder="First Name *" 
                  required 
                  value={formData.firstName}
                  onChange={handleChange}
                  className="contact-form-input"
                />
                <input 
                  type="text" 
                  name="lastName"
                  placeholder="Last Name *" 
                  required 
                  value={formData.lastName}
                  onChange={handleChange}
                  className="contact-form-input"
                />
              </div>

              <input 
                type="email" 
                name="email"
                placeholder="Email *" 
                required 
                value={formData.email}
                onChange={handleChange}
                className="contact-form-input"
              />
              
              <input 
                type="text" 
                name="phone"
                placeholder="Phone *" 
                required 
                value={formData.phone}
                onChange={handleChange}
                className="contact-form-input"
              />
              
              {/* Program Type Field */}
              <select 
                name="programType"
                className="contact-form-select"
                value={formData.programType}
                onChange={handleChange}
                required
              >
                <option value="">Select Inquiry Type *</option>
                <option value="Study Abroad Consultation">Study Abroad Consultation</option>
                <option value="Visa Assistance">Visa Assistance</option>
                <option value="University Admission">University Admission</option>
                <option value="Test Preparation">Test Preparation</option>
                <option value="Scholarship Information">Scholarship Information</option>
                <option value="General Inquiry">General Inquiry</option>
                <option value="Other">Other</option>
              </select>
              
              {/* Priority Field */}
              <select 
                name="priority"
                className="contact-form-select"
                value={formData.priority}
                onChange={handleChange}
              >
                <option value="low">Priority: Low</option>
                <option value="medium">Priority: Medium</option>
                <option value="high">Priority: High</option>
                <option value="urgent">Priority: Urgent</option>
              </select>

              <textarea 
                name="message"
                placeholder="Your Message (Optional)" 
                rows="4"
                value={formData.message}
                onChange={handleChange}
                className="contact-form-textarea"
              ></textarea>
              
              {/* Hidden Fields for Admin Panel */}
              <input type="hidden" name="interest" value="General Inquiry" />
              <input type="hidden" name="source" value="contact-page" />
              <input type="hidden" name="status" value="new" />
              
              <button 
                type="submit" 
                className="contact-submit-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="contact-spinner"></span> Processing...
                  </>
                ) : (
                  <>
                    Submit Message <FaArrowRight />
                  </>
                )}
              </button>
              
              {/* Privacy Note */}
              <p className="contact-form-note">
                By submitting this form, you agree to our terms and privacy policy. 
                Your data will be stored securely and only used for counseling purposes.
              </p>
            </form>
          </div>

        </div>
      </section>

      {/* MAP */}
      <div className="contact-map-section">
        <iframe
          title="SDC Map"
          src="https://www.google.com/maps?q=SDC%20Study%20Destination%20Centre%20Kathmandu&output=embed"
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}