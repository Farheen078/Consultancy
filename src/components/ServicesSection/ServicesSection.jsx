import React, { useState, useEffect } from "react";
import "./ServicesSection.css";
import { FaUserCheck, FaFileAlt, FaGraduationCap, FaPassport, FaCogs, FaSpinner } from "react-icons/fa";
import { collection, query, where, getDocs, orderBy } from "@firebase/firestore";
import { db } from "../../firebase-config";

export default function ServiceSection() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      setLoading(true);
      setError("");
      
      const servicesRef = collection(db, 'services');
      
      const q = query(
        servicesRef,
        where('type', '==', 'homepage'),
        where('showOnHomepage', '==', true),
        where('active', '==', true),
        orderBy('displayOrder', 'asc')
      );
      
      const querySnapshot = await getDocs(q);
      
      const servicesList = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        servicesList.push({
          id: doc.id,
          ...data
        });
      });
      
      setServices(servicesList);
      
    } catch (error) {
      console.error("Error fetching services:", error);
      
      if (error.code === 'failed-precondition') {
        setError("Firestore index required. Please create composite index or contact admin.");
      } else {
        setError("Failed to load services. Please try again.");
      }
      
      setServices(getStaticServices());
    } finally {
      setLoading(false);
    }
  };

  const getStaticServices = () => {
    return [
      {
        id: "1",
        title: "STUDENT SCREENING",
        shortDescription: "We ensure that applicants meet academic and personal criteria, enabling smoother international education transitions.",
        iconName: "FaUserCheck",
        iconColor: "#1a0c31"
      },
      {
        id: "2",
        title: "DOCUMENTATION GUIDANCE",
        shortDescription: "Assistance with visa applications, compliance, and immigration paperwork.",
        iconName: "FaFileAlt",
        iconColor: "#1a0c31"
      },
      {
        id: "3",
        title: "CAREER COUNSELING",
        shortDescription: "Personalized guidance for selecting the right academic opportunities.",
        iconName: "FaGraduationCap",
        iconColor: "#1a0c31"
      },
      {
        id: "4",
        title: "ASSISTANCE ADMISSION",
        shortDescription: "Guidance to the right destination country based on profile and preferences.",
        iconName: "FaPassport",
        iconColor: "#1a0c31"
      }
    ];
  };

  const getServiceIcon = (service) => {
    const iconColor = service.iconColor || "#1a0c31";
    const style = { color: iconColor, fontSize: "40px" };
    
    switch(service.iconName) {
      case 'FaUserCheck':
        return <FaUserCheck className="service-icon" style={style} />;
      case 'FaFileAlt':
        return <FaFileAlt className="service-icon" style={style} />;
      case 'FaGraduationCap':
        return <FaGraduationCap className="service-icon" style={style} />;
      case 'FaPassport':
        return <FaPassport className="service-icon" style={style} />;
      default:
        return <FaCogs className="service-icon" style={style} />;
    }
  };

  if (loading) {
    return (
      <section className="services">
        <div className="services-container">
          <div className="services-left">
            <p className="services-tag">We have the best way to make you perfect</p>
            <h2 className="services-title">WHAT WE OFFER?</h2>
            <p className="services-text">
              Study Destination centre education consultancy came into operation a few
              years ago with the purpose of providing essential and genuine counseling for.
            </p>
            <button className="services-btn">Our Services</button>
          </div>
          
          <div className="services-right">
            <div className="loading-state">
              <FaSpinner className="spinner" />
              <p>Loading services...</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="services">
      <div className="services-container">
        <div className="services-left">
          <p className="services-tag">We have the best way to make you perfect</p>
          <h2 className="services-title">WHAT WE OFFER?</h2>
          <p className="services-text">
            Study Destination centre education consultancy came into operation a few
            years ago with the purpose of providing essential and genuine counseling for.
          </p>
          <button className="services-btn">Our Services</button>
        </div>

        <div className="services-right">
          {error && (
            <div className="error-message">
              <p>{error}</p>
              <button onClick={fetchServices}>Retry</button>
            </div>
          )}
          
          {services.length > 0 ? (
            services.map((service) => (
              <div key={service.id} className="service-card">
                {getServiceIcon(service)}
                <h3>{service.title}</h3>
                <p>{service.shortDescription}</p>
                {service.subtitle && (
                  <p style={{ fontSize: "14px", color: "#666", fontStyle: "italic", marginTop: "5px" }}>
                    {service.subtitle}
                  </p>
                )}
              </div>
            ))
          ) : (
            getStaticServices().map((service) => (
              <div key={service.id} className="service-card">
                {getServiceIcon(service)}
                <h3>{service.title}</h3>
                <p>{service.shortDescription}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}