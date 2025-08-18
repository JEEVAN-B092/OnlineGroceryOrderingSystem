/*import React, { useState } from 'react';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import ShoppingCart from './components/ShoppingCart';
import CheckoutForm from './components/CheckoutForm';
import OrderConfirmation from './components/OrderConfirmation';

export default function App() {
  const [cart, setCart] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [order, setOrder] = useState(null);

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + product.quantity } : p
        );
      }
      return [...prev, { ...product }];
    });
  };

  const handleRemoveItem = (id) => setCart((prev) => prev.filter((p) => p.id !== id));
  const handleUpdateQuantity = (id, qty) =>
    setCart((prev) => prev.map((p) => (p.id === id ? { ...p, quantity: qty } : p)));

  const handleOrderPlaced = (newOrder) => {
    setOrder(newOrder);
    setCart([]);
  };

  return (
    <div>
      <ProductList onSelectProduct={(id) => setSelectedProductId(id)} />
      <ProductDetail productId={selectedProductId} onAddToCart={handleAddToCart} />
      <ShoppingCart
        cartItems={cart}
        onRemoveItem={handleRemoveItem}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={() => {}}
      />
      <CheckoutForm cartItems={cart} onOrderPlaced={handleOrderPlaced} />
      <OrderConfirmation order={order} />
    </div>
  );
}*/






/*import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Searchbar from "./components/Searchbar";
import ShoppingCart from "./components/ShoppingCart";

// Dummy page components
function Home() {
  return <Searchbar/>
}
function Orders() {
  return <h2>Your Orders</h2>;
}

function Profile() {
  return <h2>Your Profile</h2>;
}

export default function App() {
  return (
    <Router>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/ShoppingCart" element={<ShoppingCart/>} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
      
    </Router>
  );
}*/






import React, { useEffect, useMemo, useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate, useParams } from "react-router-dom";
import Navbar from "./components/Navbar";
import Searchbar from "./components/Searchbar";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import ShoppingCart from "./components/ShoppingCart";
import CheckoutForm from "./components/CheckoutForm";
import OrderConfirmation from "./components/OrderConfirmation";
import { getAllProducts, getProductById, getOrders } from "./utils/api";

// -------- Small helpers --------
const sum = (arr) => arr.reduce((a, b) => a + b, 0);

function Home({ products, onSelectProduct }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        String(p.name || "").toLowerCase().includes(q) ||
        String(p.category || "").toLowerCase().includes(q) ||
        String(p.description || "").toLowerCase().includes(q)
    );
  }, [products, query]);

  return (
    <div className="container" style={{ maxWidth: 1100, margin: "0 auto", padding: "1rem" }}>
      <div style={{ marginBottom: "1rem" }}>
        <Searchbar value={query} onChange={setQuery} placeholder="Search products..." />
      </div>
      <ProductList onSelectProduct={onSelectProduct} productsOverride={filtered} />
    </div>
  );
}

function ProductDetailsPage({ onAddToCart }) {
  const { id } = useParams();
  return <ProductDetail productId={id} onAddToCart={onAddToCart} />;
}

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await getOrders?.();
        if (mounted) setOrders(Array.isArray(data) ? data : []);
      } catch (e) {
        if (mounted) setError("Failed to load orders");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => (mounted = false);
  }, []);

  if (loading) return <div style={{ padding: "1rem" }}>Loading orders…</div>;
  if (error) return <div style={{ padding: "1rem", color: "crimson" }}>[Error - You need to specify the message]</div>;
  if (!orders.length) return <div style={{ padding: "1rem" }}>No orders yet.</div>;

  return (
    <div className="container" style={{ maxWidth: 1100, margin: "0 auto", padding: "1rem" }}>
      <h2 style={{ marginBottom: "1rem" }}>Your Orders</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {orders.map((o) => (
          <li key={o.id} style={{ border: "1px solid #eee", borderRadius: 12, padding: 16, marginBottom: 12 }}>
            <div style={{ fontWeight: 600 }}>
              Order #{o.id} • {o.status || "Placed"}
            </div>
            <div style={{ fontSize: 14, opacity: 0.8 }}>
              {new Date(o.createdAt || o.date || Date.now()).toLocaleString()}
            </div>
            <div style={{ marginTop: 8 }}>
              {(o.items || []).map((it) => (
                <div key={it.id || `${o.id}-${it.productId}`} style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>
                    {it.name || it.productName} × {it.quantity}
                  </span>
                  <span>
                    {typeof it.price === "number" ? (it.price * it.quantity).toFixed(2) : ""}
                  </span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 8, fontWeight: 600 }}>
              Total: {typeof o.total === "number" ? o.total.toFixed(2) : ""}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}


function ProfilePage() {
  return <div style={{ padding: "1rem" }}>Profile page (coming soon)</div>;
}

function AppShell() {
  const navigate = useNavigate();

  // ---------- Global app state ----------
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]); // [{productId, name, price, quantity, ...}]
  const [lastOrder, setLastOrder] = useState(null);

  // Load all products one time (so Home + ProductList can reuse)
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await getAllProducts();
        if (mounted) setProducts(Array.isArray(data) ? data : []);
      } catch {
        // ignore for shell wiring; your components handle their own errors in tests
      }
    })();
    return () => (mounted = false);
  }, []);

  // ---------- Cart actions ----------
  const addToCart = async (productId, quantity = 1) => {
    // Fetch details (so we have consistent name/price)
    let p = null;
    try {
      p = await getProductById(productId);
    } catch {
      // fallback: try from products list
      p = products.find((x) => String(x.id) === String(productId));
    }
    if (!p) return;

    setCart((prev) => {
      const idx = prev.findIndex((it) => String(it.productId) === String(productId));
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + quantity };
        return copy;
      }
      return [
        ...prev,
        {
          productId: p.id,
          name: p.name,
          price: p.price,
          imageUrl: p.imageUrl,
          quantity,
        },
      ];
    });
    navigate("/cart");
  };

  const removeFromCart = (productId) =>
    setCart((prev) => prev.filter((it) => String(it.productId) !== String(productId)));

  const updateQty = (productId, qty) =>
    setCart((prev) =>
      prev.map((it) => (String(it.productId) === String(productId) ? { ...it, quantity: Math.max(1, qty) } : it))
    );



  // ---------- Checkout flow hooks ----------
  const handleCheckout = () => navigate("/checkout");

  const handleOrderSuccess = (order) => {
    // Expecting CheckoutForm to call this with created order data
    setLastOrder(order || { id: Date.now(), items: cart, total: sum(cart.map((c) => c.price * c.quantity)) });
    setCart([]); // clear cart after purchase
    navigate("/order-confirmation");
  };

  // ---------- Navigation handlers ----------
  const goToProduct = (id) => navigate(`/product/${id}`);

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home products={products} onSelectProduct={goToProduct} />} />
        <Route path="/product/:id" element={<ProductDetailsPage onAddToCart={addToCart} />} />
        <Route
          path="/cart"
          element={
            <ShoppingCart
              cartItems={cart}
              onRemove={removeFromCart}
              onUpdateQty={updateQty}
              onCheckout={handleCheckout}
            />
          }
        />
        <Route
          path="/checkout"
          element={<CheckoutForm cartItems={cart} onOrderSuccess={handleOrderSuccess} />}
        />
        <Route path="/order-confirmation" element={<OrderConfirmation order={lastOrder} />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="*" element={<div style={{ padding: "1rem" }}>Not Found</div>} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}


