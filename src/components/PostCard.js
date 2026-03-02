// =============================================
// PostCard.js — Displays a single blog post
//
// Props:
//   post {object} — Post object from the API:
//     { id, userId, title, body }
// =============================================

import React from "react";
import "./PostCard.css";

function PostCard({ post }) {
  return (
    <div className="post-card">
      {/* Post ID badge */}
      <span className="post-id">Post #{post.id}</span>

      {/* Post title — capitalized for better readability */}
      <h3 className="post-title">
        {post.title.charAt(0).toUpperCase() + post.title.slice(1)}
      </h3>

      {/* Post body text (truncated via CSS) */}
      <p className="post-body">{post.body}</p>

      {/* Author reference */}
      <div className="post-footer">
        <span className="post-author">👤 User {post.userId}</span>
        <span className="post-read">Read More →</span>
      </div>
    </div>
  );
}

export default PostCard;
