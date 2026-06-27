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
    <footer style={styles.footer} id="footer">
      <div style={styles.container}>
        
        {/* About column */}
        <div style={styles.column}>
          <div style={styles.logoWrapper}>
            <span style={styles.logoPrimary}>QATAR</span>
            <span style={styles.logoSecondary}>CHRONICLE</span>
          </div>
          <p style={styles.aboutText}>
            Doha’s premier digital news publication delivering state-of-the-art reporting, opinion columns, and localized utilities.
          </p>
          <div style={styles.socials}>
            {["facebook", "twitter", "instagram", "linkedin"].map((net) => (
              <a key={net} href={`#${net}`} style={styles.socialIcon} aria-label={`Follow on ${net}`}>
                <span style={{ fontSize: "0.75rem", textTransform: "capitalize", fontWeight: "800" }}>{net[0]}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links column */}
        <div style={styles.column}>
          <h4 style={styles.heading}>SECTIONS</h4>
          <ul style={styles.linksList}>
            <li><a href="#home" style={styles.link}>Home</a></li>
            <li><a href="#around-qatar" style={styles.link}>Around Qatar</a></li>
            <li><a href="#world" style={styles.link}>World News</a></li>
            <li><a href="#classifieds" style={styles.link}>Classifieds</a></li>
            <li><a href="#blogs" style={styles.link}>Opinion Columns</a></li>
            <li><a href="#radio-stations" style={styles.link}>Radio Streams</a></li>
          </ul>
        </div>

        {/* Info / Contact column */}
        <div style={styles.column}>
          <h4 style={styles.heading}>CONTACT</h4>
          <p style={styles.contactText}>
            <strong>Address:</strong> Level 24, Tornado Tower, West Bay, Doha, Qatar
          </p>
          <p style={styles.contactText}>
            <strong>Tel:</strong> +974 4499 8800
          </p>
          <p style={styles.contactText}>
            <strong>Email:</strong> editorial@qatarchronicle.qa
          </p>
        </div>

        {/* Newsletter Column */}
        <div style={styles.columnNewsletter}>
          <h4 style={styles.heading}>DAILY BRIEFING</h4>
          <p style={styles.briefText}>
            Subscribe to our editorial newsletter and receive breaking Qatar news straight to your inbox.
          </p>
          
          {subscribed ? (
            <div style={styles.successBox}>
              <span style={styles.successIcon}>✓</span>
              <span style={styles.successText}>Successfully subscribed!</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} style={styles.form}>
              <input 
                type="email" 
                placeholder="Enter email address..." 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={styles.input}
                required
                id="newsletter-email-input"
              />
              <button 
                type="submit" 
                style={styles.subscribeBtn}
                id="newsletter-submit-btn"
              >
                Join
              </button>
            </form>
          )}
        </div>

      </div>

      <div style={styles.bottomBar}>
        <p style={styles.copy}>
          © {currentYear} Qatar Chronicle Media Group. All rights reserved. Registered in Qatar (CR No. 129481).
        </p>
        <div style={styles.bottomLinks}>
          <a href="#privacy" style={styles.bottomLink}>Privacy Policy</a>
          <span style={styles.divider}>|</span>
          <a href="#terms" style={styles.bottomLink}>Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "var(--bg-input)",
    borderTop: "1px solid var(--border-color)",
    padding: "3.5rem 2rem 2rem 2rem",
    marginTop: "4rem",
  },
  container: {
    maxWidth: "1300px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1.2fr 0.8fr 1fr 1.2fr",
    gap: "2.5rem",
    paddingBottom: "2.5rem",
    borderBottom: "1px solid var(--border-color)",
  },
  column: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  columnNewsletter: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  logoWrapper: {
    display: "flex",
    flexDirection: "column",
    letterSpacing: "0.05em",
  },
  logoPrimary: {
    fontFamily: "var(--font-display)",
    fontWeight: "900",
    fontSize: "1.3rem",
    color: "var(--text-primary)",
    lineHeight: "1.1",
  },
  logoSecondary: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.75rem",
    fontWeight: "750",
    color: "var(--brand-primary)",
    letterSpacing: "0.3em",
    marginTop: "0.1rem",
  },
  aboutText: {
    fontSize: "0.85rem",
    color: "var(--text-secondary)",
    lineHeight: "1.6",
    fontFamily: "var(--font-sans)",
  },
  socials: {
    display: "flex",
    gap: "0.4rem",
  },
  socialIcon: {
    width: "28px",
    height: "28px",
    borderRadius: "0px", /* sharp boxes */
    backgroundColor: "transparent",
    border: "1px solid var(--border-color)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "var(--text-secondary)",
    transition: "var(--transition-fast)",
    textDecoration: "none",
  },
  heading: {
    fontFamily: "var(--font-display)",
    fontSize: "0.75rem",
    fontWeight: "900",
    color: "var(--text-primary)",
    letterSpacing: "0.12em",
    position: "relative",
    paddingBottom: "0.5rem",
    borderBottom: "1px solid var(--border-color)",
  },
  linksList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: "0.6rem",
  },
  link: {
    fontSize: "0.82rem",
    color: "var(--text-secondary)",
    transition: "var(--transition-fast)",
    textDecoration: "none",
    fontFamily: "var(--font-sans)",
    ":hover": {
      color: "var(--brand-primary)",
    }
  },
  contactText: {
    fontSize: "0.82rem",
    color: "var(--text-secondary)",
    lineHeight: "1.55",
    fontFamily: "var(--font-sans)",
  },
  briefText: {
    fontSize: "0.85rem",
    color: "var(--text-secondary)",
    lineHeight: "1.6",
    fontFamily: "var(--font-sans)",
  },
  form: {
    display: "flex",
    gap: "0.4rem",
    width: "100%",
  },
  input: {
    flexGrow: 1,
    backgroundColor: "var(--bg-color)",
    border: "1px solid var(--border-color)",
    borderRadius: "0px", /* sharp input box */
    padding: "0.5rem 0.85rem",
    color: "var(--text-primary)",
    outline: "none",
    fontSize: "0.8rem",
    fontFamily: "var(--font-sans)",
    transition: "var(--transition-fast)",
  },
  subscribeBtn: {
    backgroundColor: "var(--text-primary)",
    border: "none",
    color: "var(--bg-color)",
    padding: "0.5rem 1.25rem",
    borderRadius: "0px", /* sharp borders */
    fontWeight: "800",
    fontSize: "0.8rem",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    cursor: "pointer",
    transition: "var(--transition-fast)",
    fontFamily: "var(--font-display)",
  },
  successBox: {
    backgroundColor: "transparent",
    border: "1px solid var(--border-color)",
    padding: "0.5rem 1rem",
    borderRadius: "0px",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  successIcon: {
    color: "var(--brand-primary)",
    fontWeight: "800",
  },
  successText: {
    color: "var(--text-primary)",
    fontSize: "0.82rem",
    fontWeight: "600",
    fontFamily: "var(--font-sans)",
  },
  bottomBar: {
    maxWidth: "1300px",
    margin: "1.5rem auto 0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "1rem",
  },
  copy: {
    fontSize: "0.72rem",
    color: "var(--text-muted)",
    fontFamily: "var(--font-sans)",
  },
  bottomLinks: {
    display: "flex",
    gap: "0.75rem",
    alignItems: "center",
  },
  bottomLink: {
    fontSize: "0.72rem",
    color: "var(--text-muted)",
    textDecoration: "none",
    transition: "var(--transition-fast)",
    fontFamily: "var(--font-sans)",
    ":hover": {
      color: "var(--brand-primary)",
    }
  },
  divider: {
    color: "var(--border-color)",
    fontSize: "0.72rem",
  }
};
