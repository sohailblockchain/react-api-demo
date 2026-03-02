// =============================================
// Header.js — Navigation Header Component
//
// Props:
//   activeTab    {string}   — Currently selected tab name
//   onTabChange  {function} — Callback to change the active tab
// =============================================

import React from "react";
import "./Header.css";

// Navigation tab definitions — label shown in UI & key used in state
const TABS = [
  { key: "users", label: "👤 Users" },
  { key: "posts", label: "📝 Posts" },
  { key: "todos", label: "✅ Todos" },
];

function Header({ activeTab, onTabChange }) {
  return (
    <header className="header">
      {/* App title / brand */}
      <div className="header-brand">
        <span className="brand-icon">⚡</span>
        <div>
          <h1 className="brand-title">ReactAPI Demo</h1>
          <p className="brand-subtitle">Frontend + API Integration</p>
        </div>
      </div>

      {/* Tab navigation */}
      <nav className="header-nav">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            // Apply "active" class when this tab is currently selected
            className={`nav-btn ${activeTab === tab.key ? "active" : ""}`}
            // When clicked, notify the parent component (App.js) to switch tabs
            onClick={() => onTabChange(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </header>
  );
}

export default Header;
