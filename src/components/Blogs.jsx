"use client";

import React from "react";

const blogsData = [
  {
    id: "blog-1",
    author: {
      name: "Dr. Aisha Al-Khater",
      role: "Urban Planning Researcher",
      initials: "AK",
      color: "#1e3a8a" // deep blue
    },
    title: "Designing Doha: The Roadmap to a Sustainable, Smart City Ecosystem",
    excerpt: "How integrating green corridors, pedestrian-centric districts, and smart utility grids can secure Doha's future while mitigating the challenges of rapid urbanization.",
    date: "June 18, 2026",
    readTime: "4 min read"
  },
  {
    id: "blog-2",
    author: {
      name: "Fahad Al-Subaey",
      role: "Cultural Historian & Author",
      initials: "FS",
      color: "#78350f" // brown/amber
    },
    title: "Echoes of the Past: Safeguarding Qatari Heritage in Modern Architecture",
    excerpt: "A deep dive into how contemporary structures in Lusail and Msheireb successfully weave traditional elements of Barjeel wind towers and regional stone carving into modern skyscrapers.",
    date: "June 16, 2026",
    readTime: "6 min read"
  },
  {
    id: "blog-3",
    author: {
      name: "Miriam Al-Jaber",
      role: "Media Analyst & Journalist",
      initials: "MJ",
      color: "#065f46" // dark emerald
    },
    title: "Language and Logic: How AI and LLMs are Shaping Arabic Digital Media",
    excerpt: "Exploring the immense opportunities and localized challenges of implementing generative language models inside news agencies to refine and automate Arabic content delivery.",
    date: "June 15, 2026",
    readTime: "5 min read"
  }
];

export default function Blogs() {
  return (
    <section id="blogs" className="section-wrapper">
      <div className="fabula-section-header">
        <h3 className="fabula-section-title">Opinion & Columns</h3>
        <p className="fabula-section-subtitle">Intellectual commentary and insights from local experts in Doha</p>
      </div>

      <div className="blogs-grid">
        {blogsData.map((blog) => (
          <article key={blog.id} className="blogs-card">
            {/* Visual quote mark decoration background */}
            <span className="np-blog-quote-mark">“</span>

            {/* Author Profile block */}
            <div className="np-blog-author-section">
              <div className="np-blog-avatar-wrapper">
                <div
                  className="np-blog-avatar"
                  style={{ backgroundColor: blog.author.color }}
                >
                  {blog.author.initials}
                </div>
              </div>
              <div className="np-blog-author-info">
                <h5 className="np-blog-author-name">{blog.author.name}</h5>
                <span className="np-blog-author-role">{blog.author.role}</span>
              </div>
            </div>

            {/* Blog Post Info */}
            <div className="np-blog-content">
              <h4 className="np-blog-title">
                <a href={`#${blog.id}`}>
                  “{blog.title}”
                </a>
              </h4>
              <p className="np-blog-excerpt">{blog.excerpt}</p>
            </div>

            {/* Card Footer Meta */}
            <div className="np-blog-footer">
              <div className="np-blog-meta">
                <span>{blog.date}</span>
                <span className="np-blog-dot">•</span>
                <span>{blog.readTime}</span>
              </div>
              <span className="np-blog-arrow">→</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

