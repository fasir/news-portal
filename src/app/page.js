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

        {/* World News */}
        <NewsSection
          id="world"
          title="The Curated Edit"
          subtitle="Global insights and perspective on what matters most"
          articles={worldStories}
        />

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
