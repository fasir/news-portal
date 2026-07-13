"use client";

import React, { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="np-footer" id="footer">
      <div className="np-footer-container">
        
        {/* About column */}
        <div className="np-footer-column">
          <div className="np-footer-logo-wrapper">
            <span className="np-footer-logo-primary">QATAR</span>
            <span className="np-footer-logo-secondary">CHRONICLE</span>
          </div>
          <p className="np-footer-about-text">
            Doha’s premier digital news publication delivering state-of-the-art reporting, opinion columns, and localized utilities.
          </p>
          <div className="np-footer-socials">
            {["facebook", "twitter", "instagram", "linkedin"].map((net) => (
              <a key={net} href={`#${net}`} className="np-footer-social-icon" aria-label={`Follow on ${net}`}>
                <span style={{ fontSize: "0.75rem", textTransform: "capitalize", fontWeight: "600" }}>{net[0]}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links column */}
        <div className="np-footer-column">
          <h4 className="np-footer-heading">SECTIONS</h4>
          <ul className="np-footer-links-list">
            <li><a href="/" className="np-footer-link">Home</a></li>
            <li><a href="/around-qatar" className="np-footer-link">Around Qatar</a></li>
            <li><a href="/world" className="np-footer-link">World News</a></li>
            <li><a href="/classifieds" className="np-footer-link">Classifieds</a></li>
            <li><a href="/blogs" className="np-footer-link">Opinion Columns</a></li>
            <li><a href="/radio-stations" className="np-footer-link">Radio Streams</a></li>
          </ul>
        </div>

        {/* Info / Contact column */}
        <div className="np-footer-column">
          <h4 className="np-footer-heading">CONTACT</h4>
          <p className="np-footer-contact-text">
            <strong>Address:</strong> Level 24, Tornado Tower, West Bay, Doha, Qatar
          </p>
          <p className="np-footer-contact-text">
            <strong>Tel:</strong> +974 4499 8800
          </p>
          <p className="np-footer-contact-text">
            <strong>Email:</strong> editorial@qatarchronicle.qa
          </p>
        </div>

        {/* Newsletter Column */}
        <div className="np-footer-column">
          <h4 className="np-footer-heading">DAILY BRIEFING</h4>
          <p className="np-footer-brief-text">
            Subscribe to our editorial newsletter and receive breaking Qatar news straight to your inbox.
          </p>
          
          {subscribed ? (
            <div className="np-footer-success-box">
              <span className="np-footer-success-icon">✓</span>
              <span className="np-footer-success-text">Successfully subscribed!</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="np-footer-form">
              <input 
                type="email" 
                placeholder="Enter email address..." 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="np-footer-input"
                required
                id="newsletter-email-input"
              />
              <button 
                type="submit" 
                className="np-footer-subscribe-btn"
                id="newsletter-submit-btn"
              >
                Join
              </button>
            </form>
          )}
        </div>

      </div>

      <div className="np-footer-bottom-bar">
        <p className="np-footer-copy">
          © {currentYear} Qatar Chronicle Media Group. All rights reserved. Registered in Qatar (CR No. 129481).
        </p>
        <div className="np-footer-bottom-links">
          <a href="#privacy" className="np-footer-bottom-link">Privacy Policy</a>
          <span className="np-footer-divider">|</span>
          <a href="#terms" className="np-footer-bottom-link">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
