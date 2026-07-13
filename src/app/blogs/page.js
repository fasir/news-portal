"use client";

import React from "react";
import NewsTicker from "@/components/NewsTicker";
import Header from "@/components/Header";
import Blogs from "@/components/Blogs";
import Footer from "@/components/Footer";

export default function BlogsPage() {
  return (
    <>
      {/* Top Banner News Ticker */}
      <NewsTicker />

      {/* Main Shrinking Header */}
      <Header />

      {/* Central Content Grid */}
      <main className="content-wrapper">
        <Blogs />
      </main>

      {/* Sitemaps & Newsletter Footer */}
      <Footer />
    </>
  );
}
