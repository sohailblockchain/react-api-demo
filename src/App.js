// =============================================
// App.js — Root Component
// This is the top-level component that ties
// all other components together and manages
// the main application state.
// =============================================

import React, { useState } from "react";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  // activeTab controls which section of the dashboard is visible
  // Possible values: "users" | "posts" | "todos"
  const [activeTab, setActiveTab] = useState("users");

  return (
    <div className="app">
      {/* ---- Top Navigation Header ---- */}
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      {/* ---- Main Content Area ---- */}
      <main className="main-content">
        {/* Dashboard receives the active tab so it knows what data to fetch */}
        <Dashboard activeTab={activeTab} />
      </main>

      {/* ---- Footer ---- */}
      <footer className="footer">
        <p>
          Built with <span className="accent">React</span> &amp;{" "}
          <span className="accent">JSONPlaceholder API</span> · Demo Lecture 2026
        </p>
      </footer>
    </div>
  );
}

// Export App so index.js can import and render it
export default App;
