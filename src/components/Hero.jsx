"use client";

import React from "react";
import { getArticleBySlug } from "@/data/articles";

export default function Hero() {
  const mainArticleRaw = getArticleBySlug("doha-welcomes-global-financial-leaders");
  const mainArticle = mainArticleRaw ? {
    ...mainArticleRaw,
    category: "ECONOMY",
    link: `/news/${mainArticleRaw.slug}`
  } : {};

  const leftSubArticles = [
    getArticleBySlug("katara-tourism-surge"),
    getArticleBySlug("al-wakrah-clean-energy")
  ].filter(Boolean).map(art => ({
    ...art,
    category: art.tag,
    link: `/news/${art.slug}`
  }));

  const midArticles = [
    getArticleBySlug("qatar-airways-expansion"),
    getArticleBySlug("lusail-smart-infrastructure")
  ].filter(Boolean).map(art => ({
    ...art,
    category: art.tag,
    link: `/news/${art.slug}`
  }));

  const rightArticles = [
    getArticleBySlug("global-climate-summit"),
    getArticleBySlug("doha-metro-ai-guides"),
    getArticleBySlug("supply-chain-digitization"),
    getArticleBySlug("katara-arts-festival"),
    getArticleBySlug("global-solar-capacity")
  ].filter(Boolean).map(art => ({
    ...art,
    category: art.tag,
    link: `/news/${art.slug}`
  }));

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
