"use client";

import React from "react";
import NewsTicker from "@/components/NewsTicker";
import Header from "@/components/Header";
import Weather from "@/components/Weather";
import Footer from "@/components/Footer";

export default function WeatherPage() {
  return (
    <>
      {/* Top Banner News Ticker */}
      <NewsTicker />

      {/* Main Shrinking Header */}
      <Header />

      {/* Central Content Grid */}
      <main className="content-wrapper">
        <Weather />
      </main>

      {/* Sitemaps & Newsletter Footer */}
      <Footer />
    </>
  );
}
