"use client";

import React from "react";
import NewsTicker from "@/components/NewsTicker";
import Header from "@/components/Header";
import RadioStations from "@/components/RadioStations";
import Footer from "@/components/Footer";

export default function RadioStationsPage() {
  return (
    <>
      {/* Top Banner News Ticker */}
      <NewsTicker />

      {/* Main Shrinking Header */}
      <Header />

      {/* Central Content Grid */}
      <main className="content-wrapper">
        <RadioStations />
      </main>

      {/* Sitemaps & Newsletter Footer */}
      <Footer />
    </>
  );
}
