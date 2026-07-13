"use client";

import React from "react";
import NewsTicker from "@/components/NewsTicker";
import Header from "@/components/Header";
import Classifieds from "@/components/Classifieds";
import Footer from "@/components/Footer";

export default function ClassifiedsPage() {
  return (
    <>
      {/* Top Banner News Ticker */}
      <NewsTicker />

      {/* Main Shrinking Header */}
      <Header />

      {/* Central Content Grid */}
      <main className="content-wrapper">
        <Classifieds />
      </main>

      {/* Sitemaps & Newsletter Footer */}
      <Footer />
    </>
  );
}
