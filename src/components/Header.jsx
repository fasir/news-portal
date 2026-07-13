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
    { label: "Home", href: "/" },
    { label: "Around Qatar", href: "/around-qatar" },
    { label: "World", href: "/world" },
    { label: "Classifieds", href: "/classifieds" },
    { label: "Blogs", href: "/blogs" },
    { label: "Weather", href: "/weather" },
    { label: "Radio Stations", href: "/radio-stations" }
  ];

  return (
    <header className={`np-header ${isShrunk ? "js-shrunk" : ""}`}>
      <div className="np-header-container">
        {/* Brand Logo - Serif Editorial Style */}
        <div className="np-header-logo-container">
          <a href="/" className="np-header-logo-link">
            <span className="np-header-logo-primary">QATAR</span>
            <span className="np-header-logo-secondary">CHRONICLE</span>
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <nav className={`np-header-nav ${mobileMenuOpen ? "mobile-open" : ""}`}>
          <ul className="np-header-nav-list">
            {navItems.map((item, idx) => {
              const resolvedHref = item.href;
              return (
                <li key={idx} className="np-header-nav-item">
                  <a 
                    href={resolvedHref} 
                    className="np-header-nav-link"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop Controls (Search, Subscribe, Hamburger) */}
        <div className="np-header-controls">
          {/* Search Icon Only Button */}
          <button className="np-header-search-btn" aria-label="Search" id="header-search-btn">
            <svg className="np-header-search-icon" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </button>

          <button 
            className="np-header-subscribe-btn" 
            onClick={() => {
              const footerElement = document.getElementById("footer");
              if (footerElement) footerElement.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Subscribe
          </button>

          {/* Hamburger Menu Icon */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="np-header-hamburger"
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
    </header>
  );
}

// Insert media query responsive overrides via styled JSX or native style inject if needed, 
// but since we want premium UX, let's write CSS for mobile hamburger behavior directly in globals.css.
// In react inline styles can't do media queries, so let's document these overrides in globals.css!
