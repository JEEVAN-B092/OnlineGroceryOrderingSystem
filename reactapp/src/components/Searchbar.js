import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import "./Searchbar.css";

export default function SearchBar({ onSearch }) {
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");

  const emit = (c = category, q = query) => onSearch?.({ category: c, query: q });

  return (
    <div className="search-bar">
      <div className="search-box">
        <select
          className="search-category"
          value={category}
          onChange={(e) => { const c = e.target.value; setCategory(c); emit(c, query); }}
        >
          <option value="">All</option>
          <option value="Fruits">Fruits</option>
          <option value="Vegetables">Vegetables</option>
          <option value="Grains">Grains</option>
          <option value="Dairy">Dairy</option>
          <option value="Snacks">Snacks</option>
        </select>

        <input
          type="text"
          className="search-input"
          placeholder="Search For Grocery..."
          value={query}
          onChange={(e) => { const q = e.target.value; setQuery(q); emit(category, q); }}
        />

        <button type="button" className="search-button" aria-label="Search" onClick={() => emit()}>
          <div className="sb">
             <FontAwesomeIcon icon={faSearch} />
          </div>
        </button>
      </div>
    </div>
  );
}
