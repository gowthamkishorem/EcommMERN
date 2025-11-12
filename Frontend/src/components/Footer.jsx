import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>© {new Date().getFullYear()} ShoppyGlobe. All rights reserved.</p>
        <div className="footer-links">
          <a href="/about" target="_blank" rel="noopener noreferrer">
            About
          </a>
          <a href="/contact" target="_blank" rel="noopener noreferrer">
            Contact
          </a>
          <a href="/privacy" target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
