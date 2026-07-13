"use client";

import React from "react";

export default function NewsSection({ id, title, subtitle, articles }) {
  // Ensure we have articles
  const safeArticles = articles || [];

  return (
    <section id={id} className="section-wrapper">
      {/* Section Header */}
      <div className="fabula-section-header">
        <h3 className="fabula-section-title">{title}</h3>
        {subtitle && <p className="fabula-section-subtitle">{subtitle}</p>}
      </div>

      <div className="news-section-grid">
        {safeArticles.slice(0, 6).map((article, idx) => (
          <div key={idx} className="news-card">
            {article.image && (
              <div className="news-card-img-wrapper">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="news-card-img"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/news-placeholder.png";
                  }}
                />
              </div>
            )}
            <div className="news-card-body">
              <span className="news-card-tag">
                {article.tag || article.category || "News"}
              </span>
              <h4 className="news-card-title">
                <a href={`/news/${article.slug}`}>
                  {article.title}
                </a>
              </h4>
              <p className="news-card-excerpt">{article.excerpt}</p>
              <div className="news-card-meta">
                <img 
                  src={article.authorAvatar || "/pr-officer.png"} 
                  className="news-card-author-avatar" 
                  alt={article.author || "Staff Writer"} 
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/news-placeholder.png";
                  }}
                />
                <span className="news-card-author-name">{article.author || "Staff Writer"}</span>
                <span>•</span>
                <span>{article.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
