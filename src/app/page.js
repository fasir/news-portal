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

export default function Home() {
  const aroundQatarStories = [
    {
      title: "Katara Cultural Village Announces Record Tourism Surge in Q1",
      excerpt: "A stunning rise of 24% in tourist visits is recorded at Katara Cultural Village, highlighted by a series of traditional maritime exhibitions and fine arts showcases.",
      date: "June 19, 2026",
      readTime: "3 min read",
      tag: "Culture",
      image: "/qatar-hero.png",
      author: "Sanya Glek",
      authorAvatar: "/pr-officer.png",
      views: "10.4k",
      likes: "2.1k"
    },
    {
      title: "Al Wakrah Clean Energy Plant Commences Commercial Operations",
      excerpt: "The state-of-the-art solar desalination plant is officially commissioned, providing over 80 million gallons of pure drinking water using clean solar arrays.",
      date: "June 18, 2026",
      readTime: "4 min read",
      tag: "Sustainability",
      image: "/clean-energy.png",
      author: "Anna Silver",
      authorAvatar: "/pr-officer.png",
      views: "12.8k",
      likes: "3.2k"
    },
    {
      title: "Doha Metro Rolls Out Interactive AI Passenger Guides in Main Stations",
      excerpt: "Passengers at Msheireb and Hamad IA stations will now interact with holographic AI guides to navigate routes, purchase tickets, and receive real-time updates.",
      date: "June 17, 2026",
      readTime: "2 min read",
      tag: "Technology",
      image: "/metro-ai.png",
      author: "Sarah Mitchell",
      authorAvatar: "/pr-officer.png",
      views: "9.2k",
      likes: "1.5k"
    },
    {
      title: "Hamad International Airport Ranked World's Best Airport for 2026",
      excerpt: "Hamad International Airport secures the top spot in global rankings, recognized for its exceptional passenger services, digital indoor gardens, and transit efficiency.",
      date: "June 19, 2026",
      readTime: "4 min read",
      tag: "Aviation",
      image: "/trending-aviation.png",
      author: "Hassan Al-Thani",
      authorAvatar: "/pr-officer.png",
      views: "14.2k",
      likes: "3.5k"
    },
    {
      title: "Qatar National Museum Unveils Rare Islamic Art Collection",
      excerpt: "A collection of medieval Islamic manuscripts and ceramics goes on public display, highlighting cultural connections across centuries.",
      date: "June 15, 2026",
      readTime: "3 min read",
      tag: "Culture",
      image: "/qatar-hero.png",
      author: "Sanya Glek",
      authorAvatar: "/pr-officer.png",
      views: "9.8k",
      likes: "1.2k"
    },
    {
      title: "Doha Port Welcomes Largest Cruise Ship of the Season",
      excerpt: "Over 5,000 international passengers arrive at Doha Port, boosting local tourism, retail sales, and cultural village tours across the city.",
      date: "June 14, 2026",
      readTime: "3 min read",
      tag: "Tourism",
      image: "/supply-chain.png",
      author: "Sarah Mitchell",
      authorAvatar: "/pr-officer.png",
      views: "6.1k",
      likes: "790"
    }
  ];

  const worldStories = [
    {
      title: "Global Climate Summit Reaches Historic Decarbonization Pact",
      excerpt: "Representatives from over 160 nations sign the Doha Climate Pact, establishing aggressive targets for decarbonization and creating a green technology transfer fund.",
      date: "June 19, 2026",
      readTime: "5 min read",
      tag: "Summit",
      image: "/world-news.png",
      author: "James Carter",
      authorAvatar: "/pr-officer.png",
      views: "15.4k",
      likes: "4.1k"
    },
    {
      title: "Supply Chain Digitization Restores Global Trade Stabilization",
      excerpt: "An industry-wide report shows digital ledgers and autonomous shipping models have cut port congestion by 32%, restoring trade velocity to pre-crisis levels.",
      date: "June 18, 2026",
      readTime: "4 min read",
      tag: "Commerce",
      image: "/supply-chain.png",
      author: "Alex Wilson",
      authorAvatar: "/pr-officer.png",
      views: "11.2k",
      likes: "2.5k"
    },
    {
      title: "Global Solar Capacity Surpasses Combined Hydroelectric Generation",
      excerpt: "According to the World Renewable Council, solar installations worldwide have achieved a milestone capacity, signaling a structural pivot in global utilities.",
      date: "June 16, 2026",
      readTime: "3 min read",
      tag: "Energy",
      image: "/solar-capacity.png",
      author: "Anna Silver",
      authorAvatar: "/pr-officer.png",
      views: "9.5k",
      likes: "1.8k"
    },
    {
      title: "Tech Giants Agree on Global AI Safety Standards",
      excerpt: "Leaders from major artificial intelligence developers sign an accord in Geneva to establish protocols for model alignment and safety audits.",
      date: "June 19, 2026",
      readTime: "4 min read",
      tag: "Technology",
      image: "/trending-tech.png",
      author: "Sarah Mitchell",
      authorAvatar: "/pr-officer.png",
      views: "18.3k",
      likes: "4.2k"
    },
    {
      title: "Deep Sea Research Expedition Discovers 50 New Marine Species",
      excerpt: "An international scientific cruise in the Pacific Trench documents stunning biodiversity at depths below 6,000 meters, unlocking evolutionary secrets.",
      date: "June 12, 2026",
      readTime: "4 min read",
      tag: "Science",
      image: "/news-placeholder.png",
      author: "Anna Silver",
      authorAvatar: "/pr-officer.png",
      views: "11.1k",
      likes: "1.9k"
    },
    {
      title: "Global Market Surge Following Central Bank Policy Shifts",
      excerpt: "Equities rally globally as financial institutions announce relaxed interest frameworks, easing trade worries and inflation benchmarks.",
      date: "June 10, 2026",
      readTime: "3 min read",
      tag: "Finance",
      image: "/pearl-apartment.png",
      author: "Alex Wilson",
      authorAvatar: "/pr-officer.png",
      views: "7.4k",
      likes: "950"
    }
  ];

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
