// =============================================
// Loader.js — Loading Spinner Component
// Shown while API data is being fetched
// =============================================

import React from "react";
import "./Loader.css";

function Loader() {
  return (
    <div className="loader-wrapper">
      {/* Animated spinning ring */}
      <div className="spinner" />
      <p className="loader-text">Fetching data from API...</p>
    </div>
  );
}

export default Loader;
