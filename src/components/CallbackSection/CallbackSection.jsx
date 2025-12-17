// src/components/Home/Callback.js
import React, { useState } from "react";
import "./CallbackSection.css";
import img from "../../assets/home/home2.jpg";

export default function Callback() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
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

        <form className="callback-form" onSubmit={handleSubmit}>
          
          <input 
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input 
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />

          <input 
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
          />

          <button type="submit">Submit</button>
        </form>
      </div>
    </section>
  );
}