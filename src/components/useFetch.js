// =============================================
// useFetch.js — Custom React Hook for API Calls
//
// A reusable hook that handles:
//   - Fetching data from any URL
//   - Loading state while waiting for response
//   - Error handling if the request fails
//   - Re-fetching when the URL changes
//
// Usage:
//   const { data, loading, error } = useFetch("https://api.example.com/users");
// =============================================

import { useState, useEffect } from "react";

function useFetch(url) {
  // State to store the fetched data (null initially)
  const [data, setData] = useState(null);

  // State to track if the request is still in progress
  const [loading, setLoading] = useState(true);

  // State to store any error message
  const [error, setError] = useState(null);

  useEffect(() => {
    // Reset states when the URL changes (new tab selected)
    setLoading(true);
    setData(null);
    setError(null);

    // Build an AbortController so we can cancel the request
    // if the component unmounts before the fetch completes
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        // Make the API call with the abort signal attached
        const response = await fetch(url, { signal: controller.signal });

        // If the server returned an error status (e.g., 404, 500), throw
        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        // Parse the JSON response body
        const json = await response.json();

        // Store the data and mark loading as complete
        setData(json);
      } catch (err) {
        // Ignore cancellation errors (they happen on cleanup, not real errors)
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        // Always stop the loading spinner after the request finishes
        setLoading(false);
      }
    };

    fetchData();

    // Cleanup function: cancel the fetch request when the component unmounts
    // or when the URL changes before the previous request finished
    return () => controller.abort();
  }, [url]); // Re-run this effect whenever the URL changes

  // Return all three pieces of state to the consuming component
  return { data, loading, error };
}

export default useFetch;
