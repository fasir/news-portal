"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isShrunk, setIsShrunk] = useState(false);

  // Synchronize on mount
  useEffect(() => {
    // Scroll listener fallback for browsers that do not support native CSS scroll-driven animations (e.g. Firefox)
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsShrunk(true);
      } else {
        setIsShrunk(false);
      }
    };

    const hasCSSScrollTimeline = 
      typeof CSS !== "undefined" && 
      CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)");

    if (!hasCSSScrollTimeline) {
      window.addEventListener("scroll", handleScroll);
      // Run once initially
      handleScroll();
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Around Qatar", href: "#around-qatar" },
    { label: "World", href: "#world" },
    { label: "Classifieds", href: "#classifieds" },
    { label: "Blogs", href: "#blogs" },
    { label: "Weather", href: "#weather" },
    { label: "Radio Stations", href: "#radio-stations" }
  ];

  return (
    <header 
      className={`shrinking-header ${isShrunk ? "js-shrunk" : ""}`}
      style={{
        ...styles.header,
        ...(isShrunk ? styles.headerShrunk : {})
      }}
    >
      <div style={styles.topContainer}>
        {/* Brand Logo - Serif Editorial Style */}
        <div className="logo-container" style={styles.logoContainer}>
          <a href="/" style={styles.logoLink}>
            <span style={styles.logoPrimary}>QATAR</span>
            <span style={styles.logoSecondary}>CHRONICLE</span>
          </a>
        </div>

        {/* Desktop Controls (Search, Theme Toggle) */}
        <div style={styles.controls}>
          <div style={styles.searchWrapper}>
            <svg style={styles.searchIcon} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
            <input 
              type="text" 
              placeholder="Search news..." 
              style={styles.searchInput}
              id="header-search-input"
            />
          </div>



          {/* Hamburger Menu Icon */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            style={styles.hamburger}
            aria-label="Open navigation menu"
            id="mobile-menu-toggle"
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path>
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Main Menu Links */}
      <nav 
        className={`main-nav-bar ${mobileMenuOpen ? "mobile-open" : ""}`}
        style={styles.navigation}
      >
        <ul style={styles.navList}>
          {navItems.map((item, idx) => {
            const resolvedHref = isHome ? item.href : (item.href === "#home" ? "/" : `/${item.href}`);
            return (
              <li key={idx} style={styles.navItem}>
                <a 
                  href={resolvedHref} 
                  style={styles.navLink}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}

const styles = {
  header: {
    position: "fixed",
    top: "35px", /* below news ticker */
    left: 0,
    width: "100%",
    height: "var(--header-height-large)",
    backgroundColor: "var(--bg-color)",
    borderBottom: "1px solid var(--border-color)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "0.5rem 2rem 0 2rem",
    zIndex: 999,
    transition: "var(--transition-fast)",
  },
  headerShrunk: {
    height: "var(--header-height-small)",
    backgroundColor: "var(--bg-color)",
    borderBottom: "1.5px solid var(--text-primary)",
  },
  topContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    flexGrow: 1,
    paddingBottom: "0.5rem",
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    transition: "var(--transition-fast)",
  },
  logoLink: {
    display: "flex",
    flexDirection: "column",
    letterSpacing: "0.05em",
  },
  logoPrimary: {
    fontFamily: "var(--font-display)",
    fontWeight: "900",
    fontSize: "1.5rem",
    color: "var(--text-primary)",
    lineHeight: "1.1",
  },
  logoSecondary: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.75rem",
    fontWeight: "700",
    color: "var(--brand-primary)",
    letterSpacing: "0.35em",
    marginTop: "0.1rem",
  },
  controls: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
  },
  searchWrapper: {
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  searchIcon: {
    position: "absolute",
    left: "10px",
    width: "14px",
    height: "14px",
    color: "var(--text-muted)",
  },
  searchInput: {
    backgroundColor: "var(--bg-input)",
    border: "1px solid var(--border-color)",
    borderRadius: "0px", /* Sharp corners */
    padding: "0.4rem 1rem 0.4rem 2.2rem",
    color: "var(--text-primary)",
    outline: "none",
    fontSize: "0.8rem",
    fontFamily: "var(--font-sans)",
    width: "180px",
    transition: "var(--transition-fast)",
  },

  hamburger: {
    display: "none",
    background: "none",
    border: "none",
    color: "var(--text-primary)",
    cursor: "pointer",
  },
  navigation: {
    display: "flex",
    justifyContent: "center",
    width: "100%",
    borderTop: "1px solid var(--border-color)",
    paddingTop: "0.5rem",
    paddingBottom: "0.5rem",
  },
  navList: {
    display: "flex",
    listStyle: "none",
    gap: "2rem",
    alignItems: "center",
    justifyContent: "center",
    margin: 0,
    padding: 0,
  },
  navItem: {},
  navLink: {
    fontFamily: "var(--font-display)",
    fontWeight: "800",
    fontSize: "0.75rem",
    textTransform: "uppercase",
    color: "var(--text-secondary)",
    letterSpacing: "0.08em",
    transition: "var(--transition-fast)",
    position: "relative",
    paddingBottom: "2px",
  },
  "@media (max-width: 1024px)": {
    searchInput: {
      width: "130px",
    }
  },
  navigationMobileOpen: {},
};

// Insert media query responsive overrides via styled JSX or native style inject if needed, 
// but since we want premium UX, let's write CSS for mobile hamburger behavior directly in globals.css.
// In react inline styles can't do media queries, so let's document these overrides in globals.css!
