"use client";

import React, { useState } from "react";

const classifiedsData = [
  {
    id: "class-1",
    category: "Properties",
    title: "Luxury 2BHK Apartment in The Pearl-Qatar",
    price: "QAR 9,500 / month",
    details: "Fully furnished high-floor apartment with a panoramic sea view, spacious balcony, state-of-the-art kitchen, and private beach access.",
    location: "Porto Arabia, The Pearl",
    date: "Today",
    contact: "showRentContact",
    image: "/pearl-apartment.png",
    agent: "Hassan Al-Thani",
    agentAvatar: "/pr-officer.png"
  },
  {
    id: "class-2",
    category: "Motors",
    title: "2024 Toyota Land Cruiser GXR",
    price: "QAR 295,000",
    details: "Zero mileage, V6 Twin Turbo, full option, white exterior with premium beige leather interior. Under warranty with full service history.",
    location: "Al Waab, Doha",
    date: "1 day ago",
    contact: "showMotorContact",
    image: "/toyota-land-cruiser.png",
    agent: "Sanya Glek",
    agentAvatar: "/pr-officer.png"
  },
  {
    id: "class-3",
    category: "Jobs",
    title: "Senior Project Manager (Infrastructure)",
    price: "QAR 28,000 - 32,000 / month",
    details: "Leading engineering consultancy is looking for a Senior Project Manager with 10+ years experience in large-scale Qatar infrastructure projects.",
    location: "West Bay, Doha",
    date: "2 days ago",
    contact: "showJobContact",
    image: "/project-manager.png",
    agent: "Sarah Mitchell",
    agentAvatar: "/pr-officer.png"
  },
  {
    id: "class-4",
    category: "Properties",
    title: "Modern 4-Bedroom Villa with Private Pool",
    price: "QAR 18,000 / month",
    details: "Beautiful compound villa featuring 4 en-suite bedrooms, private pool, maid's room, central cooling, and 24/7 security. Family-friendly neighborhood.",
    location: "West Bay Lagoon, Doha",
    date: "3 days ago",
    contact: "showVillaContact",
    image: "/modern-villa.png",
    agent: "Hassan Al-Thani",
    agentAvatar: "/pr-officer.png"
  },
  {
    id: "class-5",
    category: "Motors",
    title: "2022 Porsche Cayenne Coupe",
    price: "QAR 340,000",
    details: "Metallic black, 18,000 km, agent maintained, custom wheels, panoramic sunroof, sports chrono package. Mint condition.",
    location: "Al Sadd, Doha",
    date: "4 days ago",
    contact: "showPorscheContact",
    image: "/toyota-land-cruiser.png",
    agent: "Sanya Glek",
    agentAvatar: "/pr-officer.png"
  },
  {
    id: "class-6",
    category: "Jobs",
    title: "Arabic/English Public Relations Officer",
    price: "QAR 12,000 - 15,000 / month",
    details: "Required for a multinational group. Candidates must have excellent command of Arabic/English, and possess a valid Qatar driving license.",
    location: "Salwa Road, Doha",
    date: "5 days ago",
    contact: "showProContact",
    image: "/trending-tech.png",
    agent: "Sarah Mitchell",
    agentAvatar: "/pr-officer.png"
  }
];

export default function Classifieds() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [contactModal, setContactModal] = useState(null);

  const categories = ["All", "Properties", "Motors", "Jobs"];

  const filteredItems = activeCategory === "All"
    ? classifiedsData
    : classifiedsData.filter(item => item.category === activeCategory);

  const handleContact = (item) => {
    setContactModal(item);
  };

  return (
    <section id="classifieds" className="section-wrapper">
      <div className="fabula-section-header text-center ">
        <h3 className="fabula-section-title">Local Classifieds</h3>
        <p className="fabula-section-subtitle">Premium local properties, motors, and jobs in Doha</p>
      </div>

      {/* Filter Category Tabs */}
      <div className="classifieds-filter-container">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`filter-tab-capsule ${activeCategory === cat ? "active" : ""}`}
            id={`filter-btn-${cat.toLowerCase()}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Classifieds Grid */}
      <div className="classifieds-grid">
        {filteredItems.map((item) => (
          <div key={item.id} className="classifieds-split-card">
            {/* Top Image Wrapper */}
            <div className="classifieds-card-top">
              <img
                src={item.image}
                alt={item.title}
                className="classifieds-card-img"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/news-placeholder.png";
                }}
              />
              <div className="classifieds-bookmark-btn" title="Bookmark listing">
                <svg width="12" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path>
                </svg>
              </div>
            </div>

            {/* Bottom Details Wrapper */}
            <div className="classifieds-card-body">
              <span className={`classifieds-card-category ${item.category.toLowerCase()}`}>
                {item.category}
              </span>
              <h4 className="classifieds-card-title">{item.title}</h4>
              <p className="classifieds-card-price">{item.price}</p>
              <p className="classifieds-card-details">{item.details}</p>

              <div className="classifieds-card-divider"></div>

              <div className="classifieds-card-footer">
                <div className="classifieds-agent-info">
                  <img
                    src={item.agentAvatar}
                    alt={item.agent}
                    className="classifieds-agent-avatar"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "/news-placeholder.png";
                    }}
                  />
                  <div className="classifieds-agent-meta">
                    <span className="classifieds-agent-name">{item.agent}</span>
                    <span className="classifieds-card-date">{item.date} • {item.location}</span>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleContact(item);
                  }}
                  className="classifieds-contact-btn"
                  id={`contact-btn-${item.id}`}
                >
                  Contact
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Simple Custom Contact Dialog Overlay */}
      {contactModal && (
        <div className="classifieds-overlay" onClick={() => setContactModal(null)}>
          <div className="classifieds-modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="classifieds-modal-title">Contact Advertiser</h3>
            <p className="classifieds-modal-heading">{contactModal.title}</p>
            <div className="classifieds-modal-content">
              <p className="classifieds-modal-text"><strong>Reference ID:</strong> {contactModal.id}</p>
              <p className="classifieds-modal-text"><strong>Phone:</strong> +974 4455 6677</p>
              <p className="classifieds-modal-text"><strong>Email:</strong> agents@qatarchronicle.qa</p>
              <p className="classifieds-modal-help">Please quote the Reference ID when calling or emailing.</p>
            </div>
            <button
              onClick={() => setContactModal(null)}
              className="classifieds-modal-close-btn"
              id="close-contact-modal"
            >
              Close Window
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
