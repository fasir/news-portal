"use client";

import React from "react";

const tickerItems = [
  "Doha selected to host the International Energy summit 2026",
  "Qatar Airways named World's Best Airline for another record-breaking year",
  "National Museum of Qatar unveils a stunning new digital arts pavilion",
  "Doha Metro reports record ridership following the expansion of new express routes",
  "Qatar announces major expansion in green solar energy projects in Mesaieed",
  "Hamad International Airport named world's best airport in global travel awards",
  "Qatari Riyal stabilizes against major global currencies in Q2 fiscal report"
];

export default function NewsTicker() {
  return (
    <div style={styles.tickerContainer} id="breaking-news-ticker">
      <div style={styles.tickerBadge}>
        <span className="live-pulse-dot"></span>
        <span>BREAKING</span>
      </div>
      <div className="ticker-overlay-left"></div>
      <div className="ticker-overlay-right"></div>
      <div style={styles.tickerWrapper}>
        <div style={styles.tickerTrack}>
          {/* Double list to ensure smooth infinite loop */}
          {[...tickerItems, ...tickerItems].map((item, index) => (
            <span key={index} style={styles.tickerItem}>
              {item} <span style={styles.tickerDot}>•</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  tickerContainer: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "35px",
    backgroundColor: "var(--bg-color)",
    borderBottom: "1px solid var(--border-color)",
    display: "flex",
    alignItems: "center",
    zIndex: 1000,
    overflow: "hidden",
  },
  tickerBadge: {
    backgroundColor: "var(--brand-primary)",
    color: "#ffffff",
    height: "100%",
    display: "flex",
    alignItems: "center",
    padding: "0 1rem",
    fontWeight: "600",
    fontSize: "0.7rem",
    letterSpacing: "0.12em",
    zIndex: 1001,
    borderRight: "1px solid var(--border-color)",
    fontFamily: "var(--font-display)",
  },
  tickerWrapper: {
    overflow: "hidden",
    whiteSpace: "nowrap",
    display: "flex",
    alignItems: "center",
    height: "100%",
    flexGrow: 1,
  },
  tickerTrack: {
    display: "inline-flex",
    animation: "ticker 45s linear infinite",
    alignItems: "center",
  },
  tickerItem: {
    color: "var(--text-secondary)",
    fontSize: "0.75rem",
    fontWeight: "600",
    paddingRight: "2rem",
    display: "inline-flex",
    alignItems: "center",
    gap: "2rem",
    fontFamily: "var(--font-sans)",
  },
  tickerDot: {
    color: "var(--brand-accent)",
    fontSize: "1rem",
  }
};
