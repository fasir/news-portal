"use client";

import React from "react";
import { getArticleBySlug } from "@/data/articles";

export default function Hero() {
  const mainArticleRaw = getArticleBySlug("doha-welcomes-global-financial-leaders");
  const mainArticle = mainArticleRaw
    ? { ...mainArticleRaw, category: mainArticleRaw.tag || "Featured", link: `/news/${mainArticleRaw.slug}` }
    : null;

  const trending = [
    "global-climate-summit",
    "doha-metro-ai-guides",
    "supply-chain-digitization",
    "katara-arts-festival"
  ].map(slug => getArticleBySlug(slug)).filter(Boolean).map(a => ({ ...a, link: `/news/${a.slug}`, cat: a.tag }));

  const subArticles = [
    "katara-tourism-surge",
    "al-wakrah-clean-energy",
    "qatar-airways-expansion",
    "lusail-smart-infrastructure"
  ].map(slug => getArticleBySlug(slug)).filter(Boolean).map(a => ({ ...a, link: `/news/${a.slug}`, cat: a.tag }));

  return (
    <section className="np-hero-section" aria-labelledby="home-hero">
      <div className="np-hero-container">
        <div className="np-hero-grid">
          {/* Main cover */}
          <article className="np-hero-main-card" aria-labelledby="main-hero-title">
            <div className="np-hero-image-wrapper">
                <img 
                  src={mainArticle.image} 
                  alt={mainArticle.title} 
                  className="np-hero-image" 
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/news-placeholder.png";
                  }}
                />
              <div className="np-hero-badges">
                <span className="np-badge-featured">Featured</span>
                {mainArticle && <span className="np-badge-category">{mainArticle.category}</span>}
              </div>
            </div>

            <div className="np-hero-content">
              {mainArticle ? (
                <>
                  <h1 id="main-hero-title" className="np-hero-title"><a href={mainArticle.link}>{mainArticle.title}</a></h1>
                  <p className="np-hero-excerpt">{mainArticle.excerpt}</p>
                  <div className="np-hero-meta">
                    <span className="np-hero-author">{mainArticle.author}</span>
                    <span className="np-hero-meta-dot">•</span>
                    <span>{mainArticle.date}</span>
                    <span className="np-hero-meta-dot">•</span>
                    <span>{mainArticle.readTime || "4 min read"}</span>
                  </div>
                </>
              ) : (
                <h1 className="np-hero-title">Welcome to Qatar Chronicle</h1>
              )}
            </div>

            <div className="np-hero-stats">
              <div className="np-hero-stat-box">
                <div className="np-hero-stat-val">Top Story</div>
                <div className="np-hero-stat-label">Editorial Pick</div>
              </div>
              <div className="np-hero-stat-box">
                <div className="np-hero-stat-val">{trending.length}</div>
                <div className="np-hero-stat-label">Trending Now</div>
              </div>
            </div>
          </article>

          {/* Trending / List panel */}
          <aside className="np-hero-trending-panel" aria-labelledby="trending-title">
            <div className="np-trending-inner">
              <div className="np-trending-header">
                <h3 id="trending-title" className="np-trending-title"><span className="np-trending-dot" />Trending</h3>
              </div>

              <div className="np-trending-list">
                {trending.map((item, idx) => (
                  <div key={idx} className="np-trending-item">
                    <div className="np-trending-image-wrapper">
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="np-trending-image" 
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "/news-placeholder.png";
                        }}
                      />
                    </div>
                    <div className="np-trending-text-wrapper">
                      <span className="np-trending-cat">{item.cat}</span>
                      <div className="np-trending-item-title"><a href={item.link}>{item.title}</a></div>
                      <div className="np-trending-time">{item.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>


      </div>
    </section>
  );
}
