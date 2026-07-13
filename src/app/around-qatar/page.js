"use client";

import React from "react";
import NewsTicker from "@/components/NewsTicker";
import Header from "@/components/Header";
import NewsSection from "@/components/NewsSection";
import Footer from "@/components/Footer";
import { getAroundQatarStories } from "@/data/articles";

export default function AroundQatarPage() {
  const aroundQatarStories = getAroundQatarStories();

  return (
    <>
      {/* Top Banner News Ticker */}
      <NewsTicker />

      {/* Main Shrinking Header */}
      <Header />

      {/* Central News Content Grid */}
      <main className="content-wrapper">
        <NewsSection
          id="around-qatar"
          title="Around Qatar"
          subtitle="Local stories and developments from the heart of Doha"
          articles={aroundQatarStories}
        />
      </main>

      {/* Sitemaps & Newsletter Footer */}
      <Footer />
    </>
  );
}
