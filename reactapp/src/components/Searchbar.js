import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import "./Searchbar.css";

export default function SearchBar() {
  return (
    <div className="search-bar">
      <div className="search-box">
        <select className="search-category">
          <option value="all">All</option>
          <option value="fruits">Fruits</option>
          <option value="vegetables">Vegetables</option>
          <option value="dairy">Dairy</option>
          <option value="snacks">Snacks</option>
          <option value="essentials">Essentials</option>
          <option value="grains">Grains</option>
        </select>

        <input
          type="text"
          className="search-input"
          placeholder="Search Grocery Store..."
        />

        <button className="search-button" aria-label="Search">
          <div className="sb">
          <FontAwesomeIcon icon={faSearch} />
          </div>
        </button>
      </div>
    </div>
  );
}
