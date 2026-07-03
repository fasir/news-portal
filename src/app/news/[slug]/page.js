import React from "react";
import { notFound } from "next/navigation";
import { getArticleBySlug, articles } from "@/data/articles";
import NewsTicker from "@/components/NewsTicker";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InteractiveArticleActions from "@/components/InteractiveArticleActions";

// Generate metadata for SEO
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  
  if (!article) {
    return {
      title: "Article Not Found | Qatar Chronicle",
    };
  }

  return {
    title: `${article.title} | Qatar Chronicle`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [{ url: article.image }],
    },
  };
}

// Generate static params for prerendering (Next.js Optimization)
export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function NewsDetailPage({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  // Get related/trending articles (excluding current)
  const relatedArticles = articles
    .filter((a) => a.slug !== slug)
    .slice(0, 5);

  return (
    <>
      {/* Top Banner News Ticker */}
      <NewsTicker />

      {/* Main Shrinking Header */}
      <Header />

      {/* Main Container */}
      <main className="content-wrapper detail-layout-wrapper">
        
        {/* Breadcrumbs */}
        <nav className="editorial-breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span className="separator">/</span>
          <a href={articles.some(a => a.slug === slug && a.tag === "World") ? "/#world" : "/#around-qatar"}>News</a>
          <span className="separator">/</span>
          <span className="current">{article.tag}</span>
        </nav>

        {/* Editorial Header */}
        <header className="editorial-header">
          <span className="editorial-category-badge">{article.tag.toUpperCase()}</span>
          <h1 className="editorial-headline">{article.title}</h1>
          <p className="editorial-subheadline">{article.excerpt}</p>
          
          <div className="editorial-meta-row">
            <div className="author-info">
              <img 
                src={article.authorAvatar || "/pr-officer.png"} 
                alt={article.author} 
                className="author-avatar-img"
              />
              <div>
                <span className="author-name">By {article.author}</span>
                <span className="publish-date">Published on {article.date}</span>
              </div>
            </div>
            <div className="read-time-badge">
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <span>{article.readTime}</span>
            </div>
          </div>
        </header>

        {/* Content & Sidebar Grid */}
        <div className="editorial-grid">
          
          {/* Main Article Content Column */}
          <article className="main-editorial-col">
            
            {/* Hero Image */}
            <div className="editorial-hero-image-wrapper">
              <img 
                src={article.image || "/news-placeholder.png"} 
                alt={article.title} 
                className="editorial-hero-image"
              />
              <span className="image-caption">Image: Photo illustration representing local Qatar report. (Qatar Chronicle Media Group)</span>
            </div>

            {/* Article Body */}
            <div className="editorial-body">
              {article.content && article.content.map((paragraph, index) => {
                // Add a drop cap class to the first paragraph for high-end editorial feel
                const isFirst = index === 0;
                
                // Add a pull-quote after the second paragraph if there are enough paragraphs
                const showPullQuote = index === 2;

                return (
                  <React.Fragment key={index}>
                    <p className={isFirst ? "editorial-paragraph dropcap" : "editorial-paragraph"}>
                      {paragraph}
                    </p>
                    
                    {showPullQuote && (
                      <blockquote className="editorial-pullquote">
                        "The strategic development of our clean energy and technological infrastructure represents not just capital investment, but the foundation of our next-generation sovereignty."
                      </blockquote>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Interactive Likes, Share, & Comments component */}
            <InteractiveArticleActions 
              articleSlug={article.slug} 
              initialLikes={article.likes} 
              views={article.views}
            />

          </article>

          {/* Sidebar Column */}
          <aside className="sidebar-editorial-col">
            
            {/* Trending Section */}
            <div className="sidebar-widget">
              <h3 className="widget-title">LATEST CHRONICLES</h3>
              <div className="sidebar-articles-list">
                {relatedArticles.map((relArt, idx) => (
                  <div key={idx} className="sidebar-article-card">
                    <span className="sidebar-card-tag">{relArt.tag.toUpperCase()}</span>
                    <h4 className="sidebar-card-title">
                      <a href={`/news/${relArt.slug}`}>{relArt.title}</a>
                    </h4>
                    <span className="sidebar-card-date">{relArt.date}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter widget */}
            <div className="sidebar-widget newsletter-widget-card">
              <h3 className="newsletter-card-title">DAILY CHRONICLE</h3>
              <p className="newsletter-card-desc">
                Subscribe to our daily briefing and receive breaking Qatar news straight to your inbox.
              </p>
              <div className="newsletter-card-form">
                <input 
                  type="email" 
                  placeholder="Enter email address..." 
                  className="newsletter-card-input"
                  required
                />
                <button type="button" className="newsletter-card-btn">
                  Join Briefing
                </button>
              </div>
            </div>

          </aside>

        </div>
      </main>

      {/* Sitemaps & Newsletter Footer */}
      <Footer />
    </>
  );
}
