// src/components/Home/CallbackSection.jsx
import React, { useState } from "react";
import { db } from "../../firebase-config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import "./CallbackSection.css";
import img from "../../assets/home/home2.jpg";

export default function Callback() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const contactsRef = collection(db, 'contacts');
      const contactData = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        message: formData.message.trim() || "Callback request - no additional message",
        interest: "Callback Request",
        source: "home-callback",
        sourceDetails: "Homepage Callback Form",
        status: "new",
        adminNotes: "",
        replies: [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        readAt: null,
        repliedAt: null
      };

      await addDoc(contactsRef, contactData);
      
      console.log("✅ Callback Form submitted to Firebase:", contactData);
      setSubmitted(true);
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: ""
      });

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);

    } catch (error) {
      console.error("❌ Error submitting callback form:", error);
      alert("Failed to submit your request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="callback-wrapper">

      {/* LEFT IMAGE */}
      <div className="callback-image">
        <img src={img} alt="Contact" />
      </div>

      {/* RIGHT FORM */}
      <div className="callback-form-box">
        <h2 className="callback-title">Request a Callback</h2>
        <p className="callback-sub">Our team will reach out to you shortly.</p>

        {submitted && (
          <div className="callback-success-message">
            ✅ Thank you! Your callback request has been submitted. Our team will contact you shortly.
          </div>
        )}

        <form className="callback-form" onSubmit={handleSubmit}>
          
          <input 
            type="text"
            name="name"
            placeholder="Full Name *"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input 
            type="email"
            name="email"
            placeholder="Email Address *"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input 
            type="tel"
            name="phone"
            placeholder="Phone Number *"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message (Optional)"
            value={formData.message}
            onChange={handleChange}
            rows="4"
          />

          {/* Hidden Fields for Admin Panel */}
          <input type="hidden" name="interest" value="Callback Request" />
          <input type="hidden" name="source" value="home-callback" />
          <input type="hidden" name="status" value="new" />

          <button type="submit" disabled={loading} className="callback-submit-btn">
            {loading ? (
              <>
                <span className="callback-spinner"></span> Processing...
              </>
            ) : (
              'Submit Request'
            )}
          </button>

          {/* Privacy Note */}
          <p className="callback-form-note">
            By submitting this form, you agree to our terms and privacy policy. 
            Your data will be stored securely and only used for counseling purposes.
          </p>
        </form>
      </div>
    </section>
  );
}