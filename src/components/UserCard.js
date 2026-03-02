// =============================================
// UserCard.js — Displays a single user's info
//
// Props:
//   user {object} — User object from the API:
//     { id, name, username, email, phone, website, company, address }
// =============================================

import React, { useState } from "react";
import "./UserCard.css";

function UserCard({ user }) {
  // Track whether the details section is expanded
  const [expanded, setExpanded] = useState(false);

  // Generate avatar initials from the user's name (e.g., "John Doe" → "JD")
  const initials = user.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  // Pick a consistent color for the avatar based on user ID
  const colors = ["#4f8ef7", "#a78bfa", "#34d399", "#fbbf24", "#f87171", "#fb923c"];
  const avatarColor = colors[user.id % colors.length];

  return (
    <div className="user-card">
      {/* ---- Avatar + Name Row ---- */}
      <div className="user-top">
        {/* Avatar circle with initials */}
        <div className="user-avatar" style={{ background: avatarColor }}>
          {initials}
        </div>

        <div className="user-info">
          <h3 className="user-name">{user.name}</h3>
          <p className="user-username">@{user.username}</p>
        </div>

        {/* User ID badge */}
        <span className="user-id">#{user.id}</span>
      </div>

      {/* ---- Contact Info ---- */}
      <div className="user-contact">
        <p>📧 {user.email}</p>
        <p>📞 {user.phone}</p>
        <p>🌐 {user.website}</p>
      </div>

      {/* ---- Toggle button to see more details ---- */}
      <button
        className="toggle-btn"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? "▲ Hide Details" : "▼ Show Details"}
      </button>

      {/* ---- Expandable Section: Company & Address ---- */}
      {expanded && (
        <div className="user-details">
          <div className="detail-group">
            <span className="detail-label">Company</span>
            <p>{user.company.name}</p>
            <p className="detail-muted">"{user.company.catchPhrase}"</p>
          </div>
          <div className="detail-group">
            <span className="detail-label">Address</span>
            <p>
              {user.address.street}, {user.address.city}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserCard;
