import React from "react";
import { Link } from "react-router-dom";

/**
 * NotFound component for rendering a 404 page when route does not match.
 */
function NotFound() {
  return (
    <div className="notfound-container">
      <h1>404</h1>
      <p>Oops! The page you are looking for does not exist.</p>
      <Link to="/" className="back-home-link">
        Go to Home
      </Link>
    </div>
  );
}

export default NotFound;
