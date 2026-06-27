"use client";

import React from "react";

export default function Hero() {
  const mainArticle = {
    category: "ECONOMY",
    title: "Doha Welcomes Global Financial Leaders for Milestone Investment Summit",
    excerpt: "The summit opens in Doha's West Bay financial district, bringing together ministers, central bankers, and top tech executives. Discussions center around Qatar’s ambitious green energy investments, digital infrastructure initiatives, and strengthening the position of the Riyal.",
    image: "/qatar-hero.png",
    author: "Hassan Al-Thani",
    authorAvatar: "/pr-officer.png",
    date: "June 19, 2026",
    readTime: "5 min read",
    link: "#featured-story"
  };

  const leftSubArticles = [
    {
      category: "Culture",
      title: "Katara Cultural Village Announces Record Tourism Surge in Q1",
      image: "/qatar-hero.png",
      author: "Sanya Glek",
      date: "June 19, 2026",
      link: "#katara-tourism"
    },
    {
      category: "Sustainability",
      title: "Al Wakrah Clean Energy Plant Commences Commercial Operations",
      image: "/clean-energy.png",
      author: "Anna Silver",
      date: "June 18, 2026",
      link: "#clean-energy"
    }
  ];

  const midArticles = [
    {
      category: "Aviation",
      title: "Qatar Airways Expands Network with 15 New Global Routes in 2026",
      image: "/trending-aviation.png",
      author: "Hassan Al-Thani",
      date: "June 19, 2026",
      link: "#trend-1"
    },
    {
      category: "Technology",
      title: "Lusail City Rolls Out Smart Infrastructure Framework Powered by AI",
      image: "/trending-tech.png",
      author: "Sarah Mitchell",
      date: "June 19, 2026",
      link: "#trend-2"
    }
  ];

  const rightArticles = [
    {
      category: "Summit",
      title: "Global Climate Summit Reaches Historic Decarbonization Pact",
      date: "June 19, 2026",
      link: "#decarbonization-pact"
    },
    {
      category: "Technology",
      title: "Doha Metro Rolls Out Interactive AI Passenger Guides in Main Stations",
      date: "June 17, 2026",
      link: "#metro-ai"
    },
    {
      category: "Commerce",
      title: "Supply Chain Digitization Restores Global Trade Stabilization",
      date: "June 18, 2026",
      link: "#supply-chain"
    },
    {
      category: "Culture",
      title: "Katara Amphitheater Announces International Autumn Arts Festival Lineup",
      date: "June 19, 2026",
      link: "#trend-3"
    },
    {
      category: "Energy",
      title: "Global Solar Capacity Surpasses Combined Hydroelectric Generation",
      date: "June 16, 2026",
      link: "#solar-capacity"
    }
  ];

  return (
    <section id="home" style={{ marginBottom: "3.5rem" }}>
      <div className="fabula-featured-grid">

        {/* COLUMN 1: LEFT SIDE (50% WIDTH) */}
        <div className="fabula-column fabula-col-left">

          {/* Main Large Overlay Card */}
          <div className="fabula-overlay-card main-post">
            <img
              src={mainArticle.image}
              alt={mainArticle.title}
              className="fabula-overlay-card-img"
            />
            <div className="fabula-overlay-card-content">
              <a href={mainArticle.link} className="fabula-badge-link">
                {mainArticle.category}
              </a>
              <h2 className="fabula-overlay-card-title">
                <a href={mainArticle.link}>{mainArticle.title}</a>
              </h2>
              <p className="fabula-overlay-card-excerpt">{mainArticle.excerpt}</p>

              <div className="fabula-overlay-card-meta">
                <img
                  src={mainArticle.authorAvatar}
                  className="fabula-overlay-card-author-avatar"
                  alt={mainArticle.author}
                />
                <span className="fabula-overlay-card-author-name">{mainArticle.author}</span>
                <span className="fabula-overlay-card-meta-dot">•</span>
                <span>{mainArticle.date}</span>
                <span className="fabula-overlay-card-meta-dot">•</span>
                <span>{mainArticle.readTime}</span>
              </div>
            </div>
          </div>

          {/* Bottom Row of 2 Small Overlay Cards */}
          <div className="fabula-left-bottom-row">
            {leftSubArticles.map((article, idx) => (
              <div key={idx} className="fabula-overlay-card sub-post">
                <img
                  src={article.image}
                  alt={article.title}
                  className="fabula-overlay-card-img"
                />
                <div className="fabula-overlay-card-content">
                  <a href={article.link} className="fabula-badge-link">
                    {article.category}
                  </a>
                  <h3 className="fabula-overlay-card-title">
                    <a href={article.link}>{article.title}</a>
                  </h3>
                  <div className="fabula-overlay-card-meta">
                    <span className="fabula-overlay-card-author-name">{article.author}</span>
                    <span className="fabula-overlay-card-meta-dot">•</span>
                    <span>{article.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* COLUMN 2: MIDDLE SIDE (25% WIDTH) */}
        <div className="fabula-column fabula-col-mid">
          {midArticles.map((article, idx) => (
            <div key={idx} className="fabula-vertical-card">
              <div className="fabula-vertical-card-img-wrp">
                <img
                  src={article.image}
                  alt={article.title}
                  className="fabula-vertical-card-img"
                />
              </div>
              <div className="fabula-vertical-card-content">
                <a href={article.link} className="fabula-badge-link" style={{ backgroundColor: "var(--brand-primary)" }}>
                  {article.category}
                </a>
                <h3 className="fabula-vertical-card-title">
                  <a href={article.link}>{article.title}</a>
                </h3>
                <div className="fabula-vertical-card-meta" style={{ marginTop: "auto" }}>
                  <span className="fabula-vertical-card-author-name">By {article.author}</span>
                  <span className="fabula-overlay-card-meta-dot">•</span>
                  <span>{article.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* COLUMN 3: RIGHT SIDE (25% WIDTH) */}
        <div className="fabula-column fabula-col-right">
          <h3 className="fabula-right-title">LATEST CHRONICLES</h3>
          <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", gap: "0.85rem" }}>
            {rightArticles.map((article, idx) => (
              <div key={idx} className="fabula-list-card">
                <a href={article.link} className="fabula-badge-link" style={{
                  backgroundColor: "var(--brand-primary)",
                  color: "white",
                  padding: "0.15rem 0.4rem",
                  fontSize: "0.58rem"
                }}>
                  {article.category}
                </a>
                <h4 className="fabula-list-card-title">
                  <a href={article.link}>{article.title}</a>
                </h4>
                <div className="fabula-list-card-meta">
                  <span>{article.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
