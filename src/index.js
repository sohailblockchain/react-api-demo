// =============================================
// index.js — Entry Point of the React App
// This file mounts the React application into
// the HTML <div id="root"> element.
// =============================================

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// Create a React root and render the <App /> component
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/* StrictMode helps detect potential problems in development */}
    <App />
  </React.StrictMode>
);
