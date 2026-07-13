"use client";

import React from "react";
import NewsTicker from "@/components/NewsTicker";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import NewsSection from "@/components/NewsSection";
import Classifieds from "@/components/Classifieds";
import Blogs from "@/components/Blogs";
import Weather from "@/components/Weather";
import RadioStations from "@/components/RadioStations";
import Footer from "@/components/Footer";
import { getAroundQatarStories, getWorldStories } from "@/data/articles";

export default function Home() {
  const aroundQatarStories = getAroundQatarStories();
  const worldStories = getWorldStories();

  return (
    <>
      {/* Top Banner News Ticker */}
      <NewsTicker />

      {/* Main Shrinking Header */}
      <Header />

      {/* Central News Content Grid */}
      <main className="content-wrapper">
        {/* Home / Hero Area */}
        <Hero />

        {/* Around Qatar Local News */}
        <NewsSection
          id="around-qatar"
          title="Around Qatar"
          subtitle="Local stories and developments from the heart of Doha"
          articles={aroundQatarStories}
        />

        {/* Middle Promo Banner */}
        <div className="promo-banner">
          <div className="promo-banner-left">
            <img
              src="/pr-officer.png"
              alt="Promo Specialist"
              className="promo-banner-img"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/news-placeholder.png";
              }}
            />
            <div className="promo-banner-text">
              <h4 className="promo-banner-title text-white">Get Unlimited Access to Premium Investigative Journalism</h4>
              <p className="promo-banner-desc">Support independent reporting. Subscribe today for exclusive insights, ad-free experience, and print replica.</p>
            </div>
          </div>
          <button
            className="promo-banner-btn"
            onClick={() => {
              const footerElement = document.getElementById("footer");
              if (footerElement) footerElement.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Subscribe Now
          </button>
        </div>

        {/* World News */}
        <NewsSection
          id="world"
          title="The Curated Edit"
          subtitle="Global insights and perspective on what matters most"
          articles={worldStories}
        />

        {/* Featured Cover Video Banner */}
        <div className="featured-cover-banner">
          <img
            src="/qatar-hero.png"
            alt="Art of traditional design"
            className="featured-cover-img"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "/news-placeholder.png";
            }}
          />
          <div className="featured-cover-overlay"></div>
          <div className="featured-cover-content">
            <div className="featured-cover-play-btn" onClick={() => alert("Launching video documentary...")}>
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"></path>
              </svg>
            </div>
            <h3 className="featured-cover-title">
              <span>The Symbolism Behind Qatar’s Traditional Architecture and Modern Skyline</span>
            </h3>
            <button
              className="featured-cover-action-btn"
              onClick={() => {
                alert("Launching video documentary...");
              }}
            >
              Watch Video
            </button>
          </div>
        </div>

        {/* Local Classifieds directory */}
        <Classifieds />

        {/* Opinions & Columns Blogs */}
        {/* <Blogs /> */}

        {/* Doha Interactive Weather Widget */}
        <Weather />

        {/* Live Audio Streaming Radio Deck */}
        <RadioStations />
      </main>

      {/* Sitemaps & Newsletter Footer */}
      <Footer />
    </>
  );
}
