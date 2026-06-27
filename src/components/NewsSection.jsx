"use client";

import React from "react";

export default function NewsSection({ id, title, subtitle, articles }) {
  // Ensure we have exactly 6 articles, otherwise use fallbacks
  const safeArticles = articles || [];
  
  // Distribute articles to columns
  const leftArticles = safeArticles.slice(0, 3);
  const midArticle = safeArticles[3] || null;
  const rightArticles = safeArticles.slice(4, 6);

  // Helper to render bookmark button
  const renderBookmarkButton = (light = false) => (
    <div className={`curated-bookmark-btn ${light ? 'curated-bookmark-btn-light' : ''}`} title="Bookmark story">
      <svg width="12" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path>
      </svg>
    </div>
  );

  return (
    <section id={id} className="section-wrapper">
      {/* Section Header */}
      <div className="fabula-section-header">
        <h3 className="fabula-section-title">{title}</h3>
        {subtitle && <p className="fabula-section-subtitle">{subtitle}</p>}
      </div>

      <div className="curated-grid">
        
        {/* COLUMN 1: LEFT COLUMN - 3 Horizontal Cards */}
        <div className="curated-column">
          {leftArticles.map((article, idx) => (
            <div key={idx} className="curated-horizontal-card">
              {renderBookmarkButton()}
              {article.image && (
                <div className="curated-horizontal-card-img-wrp">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    className="curated-horizontal-card-img"
                  />
                </div>
              )}
              <div className="curated-horizontal-card-content">
                <div className="curated-tags-row">
                  <span className="curated-tag-badge" style={{ color: "var(--brand-primary)" }}>
                    {article.tag || article.category || "News"}
                  </span>
                </div>
                <h4 className="curated-card-title">
                  <a href={`#${article.title.replace(/\s+/g, '-').toLowerCase()}`}>
                    {article.title}
                  </a>
                </h4>
                <div className="curated-meta-row">
                  <img 
                    src={article.authorAvatar || "/pr-officer.png"} 
                    className="curated-author-avatar" 
                    alt={article.author || "Staff Writer"} 
                  />
                  <span className="curated-author-name">{article.author || "Staff"}</span>
                  <span>•</span>
                  <span>{article.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* COLUMN 2: MIDDLE COLUMN - 1 Vertical Solid Card */}
        <div className="curated-column">
          {midArticle && (
            <div 
              className="curated-solid-card middle-card" 
              style={{ 
                '--card-bg-color': '#8d193c' // Qatar Burgundy solid fill
              }}
            >
              {renderBookmarkButton(true)}
              <div className="curated-solid-card-content">
                <div className="curated-tags-row">
                  <span className="curated-tag-badge" style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: '#ffffff' }}>
                    {midArticle.tag || midArticle.category || "Special Report"}
                  </span>
                </div>
                
                <h3 className="curated-solid-card-title">
                  <a href={`#${midArticle.title.replace(/\s+/g, '-').toLowerCase()}`}>
                    {midArticle.title}
                  </a>
                </h3>

                <div className="curated-card-stats">
                  <span><span className="curated-stat-val">{midArticle.views || "12.5k"}</span> views</span>
                  <span><span className="curated-stat-val">{midArticle.likes || "2.1k"}</span> likes</span>
                </div>

                <div className="curated-meta-row curated-meta-row-light">
                  <img 
                    src={midArticle.authorAvatar || "/pr-officer.png"} 
                    className="curated-author-avatar" 
                    alt={midArticle.author || "Staff Writer"} 
                  />
                  <span className="curated-author-name-light">BY {midArticle.author || "Staff"}</span>
                  <span>•</span>
                  <span>{midArticle.date}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* COLUMN 3: RIGHT COLUMN - 1 Overlay Card + 1 Solid Card */}
        <div className="curated-column">
          {rightArticles[0] && (
            <div className="curated-overlay-card">
              {renderBookmarkButton(true)}
              <img 
                src={rightArticles[0].image || "/news-placeholder.png"} 
                alt={rightArticles[0].title} 
                className="curated-overlay-card-img"
              />
              <div className="curated-overlay-card-content">
                <div className="curated-tags-row">
                  <span className="curated-tag-badge" style={{ backgroundColor: 'var(--brand-primary)', color: '#ffffff' }}>
                    {rightArticles[0].tag || rightArticles[0].category || "Spotlight"}
                  </span>
                </div>
                
                <h4 className="curated-overlay-card-title">
                  <a href={`#${rightArticles[0].title.replace(/\s+/g, '-').toLowerCase()}`}>
                    {rightArticles[0].title}
                  </a>
                </h4>

                <div className="curated-card-stats" style={{ marginBottom: "0.5rem" }}>
                  <span><span className="curated-stat-val">{rightArticles[0].views || "8.2k"}</span> views</span>
                  <span><span className="curated-stat-val">{rightArticles[0].likes || "1.5k"}</span> likes</span>
                </div>

                <div className="curated-meta-row curated-meta-row-light">
                  <img 
                    src={rightArticles[0].authorAvatar || "/pr-officer.png"} 
                    className="curated-author-avatar" 
                    alt={rightArticles[0].author || "Staff Writer"} 
                  />
                  <span className="curated-author-name-light">BY {rightArticles[0].author || "Staff"}</span>
                  <span>•</span>
                  <span>{rightArticles[0].date}</span>
                </div>
              </div>
            </div>
          )}

          {rightArticles[1] && (
            <div 
              className="curated-solid-card right-card" 
              style={{ 
                '--card-bg-color': '#0f4c75' // Elegant blue fill for right solid card
              }}
            >
              {renderBookmarkButton(true)}
              <div className="curated-solid-card-content">
                <div className="curated-tags-row">
                  <span className="curated-tag-badge" style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: '#ffffff' }}>
                    {rightArticles[1].tag || rightArticles[1].category || "Insight"}
                  </span>
                </div>
                
                <h4 className="curated-solid-card-title" style={{ fontSize: "1.2rem" }}>
                  <a href={`#${rightArticles[1].title.replace(/\s+/g, '-').toLowerCase()}`}>
                    {rightArticles[1].title}
                  </a>
                </h4>

                <div className="curated-card-stats" style={{ marginBottom: "0.5rem" }}>
                  <span><span className="curated-stat-val">{rightArticles[1].views || "5.4k"}</span> views</span>
                  <span><span className="curated-stat-val">{rightArticles[1].likes || "850"}</span> likes</span>
                </div>

                <div className="curated-meta-row curated-meta-row-light">
                  <img 
                    src={rightArticles[1].authorAvatar || "/pr-officer.png"} 
                    className="curated-author-avatar" 
                    alt={rightArticles[1].author || "Staff Writer"} 
                  />
                  <span className="curated-author-name-light">BY {rightArticles[1].author || "Staff"}</span>
                  <span>•</span>
                  <span>{rightArticles[1].date}</span>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
