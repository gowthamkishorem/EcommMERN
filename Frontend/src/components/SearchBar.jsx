import React from "react";

/**
 * SearchBar component for filtering products by search term.
 * Props:
 *  - searchTerm: current search string
 *  - setSearchTerm: function to update search string
 */
function SearchBar({ searchTerm, setSearchTerm }) {
  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={handleChange}
        aria-label="Search products"
      />
    </div>
  );
}

export default SearchBar;
