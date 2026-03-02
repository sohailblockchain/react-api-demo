// =============================================
// Dashboard.js — Main Content Component
//
// Decides which panel to show based on activeTab,
// fetches data from the JSONPlaceholder API,
// and renders results in a responsive grid.
//
// API used: https://jsonplaceholder.typicode.com
// (A free fake REST API perfect for demos)
//
// Props:
//   activeTab {string} — "users" | "posts" | "todos"
// =============================================

import React, { useState } from "react";
import useFetch from "./useFetch";
import UserCard from "./UserCard";
import PostCard from "./PostCard";
import TodoItem from "./TodoItem";
import Loader from "./Loader";
import "./Dashboard.css";

// Map each tab to its API endpoint (we limit to 10 items with _limit=10)
const API_ENDPOINTS = {
  users: "https://jsonplaceholder.typicode.com/users",
  posts: "https://jsonplaceholder.typicode.com/posts?_limit=12",
  todos: "https://jsonplaceholder.typicode.com/todos?_limit=15",
};

function Dashboard({ activeTab }) {
  // Build the URL for the currently active tab
  const url = API_ENDPOINTS[activeTab];

  // Use our custom hook to fetch data from the API
  const { data, loading, error } = useFetch(url);

  // Search query state — filters displayed items by title/name
  const [search, setSearch] = useState("");

  // ---- Filter logic ----
  // Filter the fetched items based on the search input
  const filtered = data
    ? data.filter((item) => {
        const term = search.toLowerCase();
        // Each resource type has a different field to search by
        if (activeTab === "users") return item.name.toLowerCase().includes(term);
        if (activeTab === "posts") return item.title.toLowerCase().includes(term);
        if (activeTab === "todos") return item.title.toLowerCase().includes(term);
        return true;
      })
    : [];

  return (
    <div className="dashboard">
      {/* ---- Section Header ---- */}
      <div className="dashboard-header">
        <div>
          <h2 className="section-title">
            {activeTab === "users" && "👤 All Users"}
            {activeTab === "posts" && "📝 Latest Posts"}
            {activeTab === "todos" && "✅ Todo List"}
          </h2>
          <p className="section-subtitle">
            Data fetched live from{" "}
            <a
              href="https://jsonplaceholder.typicode.com"
              target="_blank"
              rel="noreferrer"
            >
              JSONPlaceholder API
            </a>
          </p>
        </div>

        {/* ---- Search Bar ---- */}
        <input
          className="search-input"
          type="text"
          placeholder={`Search ${activeTab}...`}
          value={search}
          // Update search state as the user types
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* ---- Status Badge ---- */}
      {!loading && !error && (
        <p className="result-count">
          Showing <strong>{filtered.length}</strong> results
        </p>
      )}

      {/* ---- Loading State ---- */}
      {loading && <Loader />}

      {/* ---- Error State ---- */}
      {error && (
        <div className="error-box">
          <span>⚠️</span>
          <p>Failed to load data: <strong>{error}</strong></p>
          <p>Make sure you're connected to the internet.</p>
        </div>
      )}

      {/* ---- Data Grid ---- */}
      {!loading && !error && (
        <div className={`grid grid-${activeTab}`}>
          {filtered.length === 0 ? (
            // Show empty state if search returns no results
            <div className="empty-state">
              <p>🔍 No results for "<strong>{search}</strong>"</p>
            </div>
          ) : (
            // Render the appropriate card type for each item
            filtered.map((item) => {
              if (activeTab === "users") return <UserCard key={item.id} user={item} />;
              if (activeTab === "posts") return <PostCard key={item.id} post={item} />;
              if (activeTab === "todos") return <TodoItem key={item.id} todo={item} />;
              return null;
            })
          )}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
