"use client";

import React from "react";
import NewsTicker from "@/components/NewsTicker";
import Header from "@/components/Header";
import NewsSection from "@/components/NewsSection";
import Footer from "@/components/Footer";
import { getWorldStories } from "@/data/articles";

export default function WorldPage() {
  const worldStories = getWorldStories();

  return (
    <>
      {/* Top Banner News Ticker */}
      <NewsTicker />

      {/* Main Shrinking Header */}
      <Header />

      {/* Central News Content Grid */}
      <main className="content-wrapper">
        <NewsSection
          id="world"
          title="The Curated Edit"
          subtitle="Global insights and perspective on what matters most"
          articles={worldStories}
        />
      </main>

      {/* Sitemaps & Newsletter Footer */}
      <Footer />
    </>
  );
}
