/*import React, { useEffect, useState, useCallback } from 'react';
import './ProductList.css';
import { getAllProducts, getProductsByCategory } from '../utils/api';
import Searchbar from './Searchbar';

export default function ProductList({ onSelectProduct }) {
  const [raw, setRaw] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('');

  const applyQuery = (list, q) =>
    !q ? list : list.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));

  const fetchByCategory = useCallback((cat, q = '') => {
    setLoading(true);
    setError('');
    const fetchFn = cat ? getProductsByCategory : getAllProducts;
    fetchFn(cat)
      .then(data => {
        const arr = Array.isArray(data) ? data : [];
        setRaw(arr);
        setProducts(applyQuery(arr, q));
      })
      .catch(() => setError('Failed to fetch products'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { fetchByCategory('', ''); }, [fetchByCategory]);

  const handleSearch = ({ category = '', query = '' }) => {
    if (category === 'All' || category === 'all') category = ''; 
    if (category !== activeCategory) {
      setActiveCategory(category);
      fetchByCategory(category, query);  
    } else {
      setProducts(applyQuery(raw, query)); 
    }
  };

  return (
    <div>
      <Searchbar onSearch={handleSearch} />

      {error && <div data-testid="products-error">Failed to fetch products</div>}
      {loading && <div data-testid="products-loading"><p>Loading...</p></div>}

      {!loading && !error && (
        <div data-testid="product-list">
          {products.length === 0 ? (
            <div data-testid="no-products">No products found</div>
          ) : (
            
            products.map(p => (
              <div key={p.id} data-testid={`product-${p.id}`}>
                <span data-testid={`product-name-${p.id}`}>{p.name}</span>
                {p.stockQuantity > 0 ? (
                  <span data-testid={`in-stock-${p.id}`}>In Stock</span>
                ) : (
                  <span data-testid={`out-of-stock-${p.id}`}>Out of Stock</span>
                )}
                <button
                  data-testid={`select-product-${p.id}`}
                  onClick={() => onSelectProduct?.(p.id)}
                >
                  View
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

*/






import React, { useEffect, useState, useCallback } from "react";
import "./ProductList.css";
import { getAllProducts, getProductsByCategory } from "../utils/api";
import Searchbar from "./Searchbar";

export default function ProductList({ onSelectProduct }) {
  const [raw, setRaw] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState("");

  const applyQuery = (list, q) =>
    !q ? list : list.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));

  const fetchByCategory = useCallback((cat, q = "") => {
    setLoading(true);
    setError("");
    const fetchFn = cat ? getProductsByCategory : getAllProducts;
    fetchFn(cat)
      .then((data) => {
        const arr = Array.isArray(data) ? data : [];
        setRaw(arr);
        setProducts(applyQuery(arr, q));
      })
      .catch(() => setError("Failed to fetch products"))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchByCategory("", "");
  }, [fetchByCategory]);

  const handleSearch = ({ category = "", query = "" }) => {
    if (category === "All" || category === "all") category = "";
    if (category !== activeCategory) {
      setActiveCategory(category);
      fetchByCategory(category, query);
    } else {
      setProducts(applyQuery(raw, query));
    }
  };

  return (
    <div>
      <Searchbar onSearch={handleSearch} />

      {error && <div data-testid="products-error">Failed to fetch products</div>}
      {loading && (
        <div data-testid="products-loading">
          <p>Loading...</p>
        </div>
      )}

      {!loading && !error && (
        <div id="product-list" data-testid="product-list" className="product-list-wrapper">
          {products.length === 0 ? (
            <div data-testid="no-products">No products found</div>
          ) : (
            products.map((p) => (
              <div key={p.id} className="product-card" data-testid={`product-${p.id}`}>
                <img src={p.imageUrl || "/placeholder.png"} alt={p.name} />

                <h3 data-testid={`product-name-${p.id}`}>{p.name}</h3>

                {p.stockQuantity > 0 ? (
                  <div className="stock in" data-testid={`in-stock-${p.id}`}>
                    In Stock
                  </div>
                ) : (
                  <div className="stock out" data-testid={`out-of-stock-${p.id}`}>
                    Out of Stock
                  </div>
                )}

                <div className="card-buttons">
                  <button
                    className="view-btn"
                    data-testid={`select-product-${p.id}`}
                    onClick={() => onSelectProduct?.(p.id)}
                  >
                    View
                  </button>
                  <button className="cart-btn" onClick={() => console.log("Add to cart:", p.id)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
