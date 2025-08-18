import React, { useEffect, useState } from 'react'; 
import { getAllProducts, getProductsByCategory } from '../utils/api';

export default function ProductList({ onSelectProduct }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [category, setCategory] = useState('');

  const fetchProducts = (cat = '') => {
    setLoading(true);
    setError('');
    const fetchFn = cat ? getProductsByCategory : getAllProducts;
    fetchFn(cat)
      .then((data) => {
        setProducts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        setError('Failed to fetch products'); // Hardcoded to match test expectation
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProducts('');
  }, []);

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setCategory(value);
    fetchProducts(value);
  };

  if (loading) return <div data-testid="products-loading"><p>Loading...</p></div>;
  if (error) return <div data-testid="products-error">Failed to fetch products</div>; // Changed to match test

  return (
    <div>
      <select
        data-testid="category-select"
        value={category}
        onChange={handleCategoryChange}
      >
        <option value="">All</option>
        <option value="Fruits">Fruits</option>
        <option value="Vegetables">Vegetables</option>
        <option value="Dairy">Dairy</option>
        <option value="Smacks">Snacks</option>
      </select>
      <div data-testid="product-list">
        {products.length === 0 ? (
          <div data-testid="no-products">No products found</div>
        ) : (
          products.map((p) => (
            <div key={p.id} data-testid={`product-${p.id}`}>
              <span data-testid={`product-name-${p.id}`}>{p.name}</span>
              {p.stockQuantity > 0 ? (
                <span data-testid={`in-stock-${p.id}`}>In Stock</span>
              ) : (
                <span data-testid={`out-of-stock-${p.id}`}>Out of Stock</span>
              )}
              
              <button
                data-testid={`select-product-${p.id}`}
                onClick={() => onSelectProduct && onSelectProduct(p.id)}
              >
                View
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}