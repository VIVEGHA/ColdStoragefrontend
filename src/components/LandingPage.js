import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../style/landingpage.css";

const images = [
  require("../asscets/cs1.jpg"),
  require("../asscets/cs2.jpg"),
  require("../asscets/cs3.jpg"),
  require("../asscets/cs4.webp"),
  require("../asscets/cs5.webp"),
  require("../asscets/cs6.webp"),
  require("../asscets/cs7.webp"),
  require("../asscets/cs8.jpg"),
  require("../asscets/cs9.webp"),
];

// ================= Features Section =================
const FeaturesSection = () => (
  <section className="features-section-container">
    <h2 className="features-title">Complete Cold Storage Solution</h2>
    <p className="features-subtitle">
      Everything you need to monitor, manage, and optimize your cold storage operations.
    </p>
    <div className="features-grid">
      <div className="feature-card">
        <div className="icon">❄️</div>
        <h3 className="card-title">Real-time Temperature Monitoring</h3>
        <p className="card-description">
          Monitor cold storage temperatures with precision sensors and instant updates.
        </p>
      </div>
      <div className="feature-card">
        <div className="icon">🤖</div>
        <h3 className="card-title">ML Predictions</h3>
        <p className="card-description">
          Advanced machine learning algorithms predict temperature changes and optimize efficiency.
        </p>
      </div>
      <div className="feature-card">
        <div className="icon">📊</div>
        <h3 className="card-title">Analytics Dashboard</h3>
        <p className="card-description">
          Get insights on temperature patterns, efficiency, and storage optimization.
        </p>
      </div>
      <div className="feature-card">
        <div className="icon">🔔</div>
        <h3 className="card-title">Alerts & Notifications</h3>
        <p className="card-description">
          Receive instant alerts when abnormal conditions occur in your cold storage.
        </p>
      </div>
    </div>
  </section>
);

// ================= Why Choose Section =================
const WhyChooseSection = () => (
  <section className="why-choose-container">
    <h2 className="section-heading">Why Choose FrostIQ?</h2>
    <p className="section-subheading">
      Our comprehensive monitoring system helps businesses maintain optimal storage conditions,
      reduce waste, and ensure compliance with industry regulations.
    </p>
    <ul className="benefits-list">
      <li>Protect product spoilage and reduce waste</li>
      <li>Ensure compliance with food safety regulations</li>
      <li>Reduce energy costs with AI optimization</li>
      <li>Get instant alerts via SMS, email, or mobile app</li>
      <li>Report data for audits and compliance reporting</li>
      <li>Monitor multiple locations seamlessly</li>
    </ul>
  </section>
);

// ================= Dashboard Preview =================
const DashboardPreview = () => {
  const coldStorageData = [
    { name: "Cold Storage A", temperature: -18, color: "blue" },
    { name: "Cold Storage B", temperature: -20, color: "green" },
    { name: "Cold Storage C", temperature: -15, color: "orange" },
  ];

  return (
    <section className="dashboard-preview-container">
      <h3 className="dashboard-title">Real-time Dashboard</h3>
      <p className="dashboard-subtitle">
        Monitor all your locations from a single, intuitive interface
      </p>
      <div className="dashboard-list">
        {coldStorageData.map((item, index) => (
          <div key={index} className="storage-item">
            <span className="storage-name">{item.name}</span>
            <span className="temperature" style={{ color: item.color }}>
              {item.temperature}°C
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

// ================= Call To Action =================
const CallToAction = ({ navigate }) => (
  <section className="cta-container">
    <div className="cta-content">
      <h2 className="cta-heading">Ready to Protect Your Inventory?</h2>
      <p className="cta-text">
        Join thousands of businesses already using FrostIQ to maintain optimal storage conditions.
      </p>
      <div className="cta-buttons">
        <button className="get-started-button" onClick={() => navigate("/login")}>
          Get Started
        </button>
      </div>
    </div>
  </section>
);

// ================= Landing Page =================
export default function LandingPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="landing-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-brand">
          <div className="navbar-icon">❄</div>
          <div className="navbar-title">
            <div className="title-main">FrostIQ</div>
          </div>
        </div>
        <ul className="nav-links">
          <li onClick={() => navigate("/register")}>Register</li>
          <li onClick={() => navigate("/login")}>Login</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Smart Cold Storage Monitoring</h1>
          <p>
            FrostIQ helps you track, predict, and control storage conditions — ensuring freshness,
            efficiency, and safety across all your cold storage units.
          </p>
          <button onClick={() => navigate("/login")} className="get-started-btn">
            Get Started
          </button>
        </div>
        <div className="hero-image">
          <img src={images[currentIndex]} alt="Slideshow" />
        </div>
      </section>

      {/* Additional Sections */}
      <FeaturesSection />
      <WhyChooseSection />
      <DashboardPreview />
      <CallToAction navigate={navigate} />

      {/* Contact Section */}
      <section className="contact">
        <h2>Contact Us</h2>
        <p>Email: support@frostiq.com</p>
        <p>Phone: +91 98765 43210</p>
      </section>
    </div>
  );
}
