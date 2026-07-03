"use client";

import React, { useState, useEffect } from "react";

export default function InteractiveArticleActions({ articleSlug, initialLikes, views }) {
  const [likes, setLikes] = useState(parseInt(initialLikes) || 0);
  const [hasLiked, setHasLiked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");

  // Load default comments on mount based on articleSlug
  useEffect(() => {
    const defaultComments = {
      "doha-welcomes-global-financial-leaders": [
        { name: "Tariq Al-Muftah", text: "Fascinating summit! Looking forward to seeing the new CBDC framework details. This will position Doha as a primary fintech pioneer.", date: "June 20, 2026 at 10:15 AM" },
        { name: "Miriam Vance", text: "Green energy investment is exactly what we need to focus on. A robust Riyal backed by sustainable tech is a smart long-term strategy.", date: "June 19, 2026 at 4:32 PM" }
      ],
      "katara-tourism-surge": [
        { name: "John Davis", text: "We visited the maritime exhibition last week, it was absolutely wonderful! The dhow reconstructions are highly detailed and educational.", date: "June 20, 2026 at 8:20 AM" },
        { name: "Fatima Al-Thani", text: "Katara always hosts the best cultural events. So proud to see the tourism numbers growing year on year.", date: "June 19, 2026 at 11:12 PM" }
      ],
      "al-wakrah-clean-energy": [
        { name: "Khalid Al-Sowaidi", text: "A major milestone for Qatar's sustainability goals. The integration of battery arrays ensures water security which is crucial for our future.", date: "June 18, 2026 at 2:05 PM" }
      ],
      "qatar-airways-expansion": [
        { name: "Elena Rostova", text: "More direct routes to South America will make traveling so much easier. Qatar Airways remains the gold standard in aviation.", date: "June 20, 2026 at 12:45 PM" }
      ]
    };

    setComments(defaultComments[articleSlug] || [
      { name: "Ali Al-Haji", text: "Very insightful report. It's great to see Qatar continuing to lead in this sector.", date: "June 19, 2026 at 3:10 PM" }
    ]);
  }, [articleSlug]);

  const handleLike = () => {
    if (!hasLiked) {
      setLikes(prev => prev + 1);
      setHasLiked(true);
    } else {
      setLikes(prev => prev - 1);
      setHasLiked(false);
    }
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim()) return;

    const newComment = {
      name: commentName.trim(),
      text: commentText.trim(),
      date: new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
      }) + " at " + new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit"
      })
    };

    setComments(prev => [newComment, ...prev]);
    setCommentName("");
    setCommentText("");
  };

  return (
    <div className="interactive-actions-wrapper">
      {/* Article Stats & Actions Bar */}
      <div className="article-actions-bar">
        <div className="article-stat-item">
          <span className="stat-label">Views</span>
          <span className="stat-value">{views || "10k"}</span>
        </div>

        <div className="article-action-buttons">
          {/* Like Button */}
          <button 
            onClick={handleLike}
            className={`action-btn like-btn ${hasLiked ? "liked" : ""}`}
            title={hasLiked ? "Unlike this story" : "Like this story"}
            id="article-like-button"
          >
            <svg width="18" height="18" fill={hasLiked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
            </svg>
            <span>{likes} {likes === 1 ? "Like" : "Likes"}</span>
          </button>

          {/* Bookmark Button */}
          <button className="action-btn bookmark-btn" title="Bookmark story" id="article-bookmark-button">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path>
            </svg>
            <span>Save</span>
          </button>

          {/* Copy Link Button */}
          <button 
            onClick={handleCopyLink} 
            className="action-btn copy-btn"
            title="Copy link to clipboard"
            id="article-share-button"
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 10.742l-3.418 3.418a4.5 4.5 0 006.364 6.364l3.418-3.418m0-7.364L14.482 6.36a4.5 4.5 0 00-6.364-6.364L4.7 3.418"></path>
            </svg>
            <span>{copied ? "Copied!" : "Share"}</span>
          </button>
        </div>
      </div>

      {/* Editorial Comments Section */}
      <section className="comments-section-container">
        <h3 className="comments-title">
          Reader Discussion <span className="comments-count">({comments.length})</span>
        </h3>

        {/* Comment Form */}
        <form onSubmit={handleAddComment} className="comment-form-grid">
          <div className="input-group">
            <input 
              type="text" 
              placeholder="Your Name" 
              value={commentName}
              onChange={(e) => setCommentName(e.target.value)}
              className="comment-input"
              required
              id="comment-name-input"
            />
          </div>
          <div className="input-group">
            <textarea 
              placeholder="Join the discussion... Type your comment here." 
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="comment-textarea"
              rows="3"
              required
              id="comment-text-input"
            ></textarea>
          </div>
          <button type="submit" className="comment-submit-btn" id="comment-submit-button">
            Post Comment
          </button>
        </form>

        {/* Comments List */}
        <div className="comments-list">
          {comments.map((comment, idx) => (
            <div key={idx} className="comment-card-minimal">
              <div className="comment-card-meta">
                <span className="commenter-name">{comment.name}</span>
                <span className="comment-date">{comment.date}</span>
              </div>
              <p className="comment-content-text">{comment.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
