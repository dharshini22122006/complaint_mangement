
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">ComplaintCare</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
          <Link to="/login" className="login-btn">Login</Link>
          <Link to="/signup" className="register-btn">Register</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>
            Your Voice Matters.
            <span> We Are Here to Help.</span>
          </h1>

          <p>
            Submit your complaints, track their progress, and
            get solutions easily through our Complaint Management System.
          </p>

          <div className="hero-buttons">
            <Link to="/login" className="primary-btn">
              Submit a Complaint
            </Link>

            <Link to="/login" className="secondary-btn">
              Track Complaint
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-card">
            <span className="image-icon">📢</span>
            <h3>We Listen. We Resolve.</h3>
            <p>Your complaints are our priority.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <h2>About Our System</h2>
        <p>
          Our Complaint Management System provides a simple and
          transparent platform for users to submit complaints.
          Administrators can assign complaints to staff members,
          while users can track updates until resolution.
        </p>
      </section>

      {/* Services Section */}
      <section className="services-section" id="services">
        <h2>Our Services</h2>

        <div className="service-cards">
          <div className="service-card">
            <span>📝</span>
            <h3>Submit Complaints</h3>
            <p>Submit your complaints easily through our online platform.</p>
          </div>

          <div className="service-card">
            <span>🔍</span>
            <h3>Track Complaints</h3>
            <p>Check the current status of your submitted complaints.</p>
          </div>

          <div className="service-card">
            <span>✅</span>
            <h3>Quick Resolution</h3>
            <p>Get updates and resolution details from assigned staff.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <h2>Need Help?</h2>
        <p>We are always ready to listen and help you.</p>
        <Link to="/login" className="primary-btn">
          Get Started
        </Link>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 ComplaintCare. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
