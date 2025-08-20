/*import React, { useEffect, useMemo, useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate, useParams } from "react-router-dom";
import Navbar from "./components/Navbar";
// import Searchbar from "./components/Searchbar";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import ShoppingCart from "./components/ShoppingCart";
import CheckoutForm from "./components/CheckoutForm";
import OrderConfirmation from "./components/OrderConfirmation";
import { getAllProducts, getProductById, getOrders } from "./utils/api";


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
   {<div style={{ marginBottom: "1rem" }}>
    <Searchbar value={query} onChange={setQuery} placeholder="Search products..." />
   </div> }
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


 const [products, setProducts] = useState([]);
 const [cart, setCart] = useState([]); // [{productId, name, price, quantity, ...}]
 const [lastOrder, setLastOrder] = useState(null);

 
 useEffect(() => {
  let mounted = true;
  (async () => {
   try {
    const data = await getAllProducts();
    if (mounted) setProducts(Array.isArray(data) ? data : []);
   } catch {
    
   }
  })();
  return () => (mounted = false);
 }, []);


 
 const addToCart = async (productId, quantity = 1) => {
  
  let p = null;
  try {
   p = await getProductById(productId);
  } catch {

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



 
 const handleCheckout = () => navigate("/checkout");

 const handleOrderSuccess = (order) => {
  
  setLastOrder(order || { id: Date.now(), items: cart, total: sum(cart.map((c) => c.price * c.quantity)) });
  setCart([]); // clear cart after purchase
  navigate("/order-confirmation");
 };

 
 const goToProduct = (id) => navigate(`/api/product/${id}`);
 

 return (
  <div>
   <Navbar />
   <Routes>
    <Route path="/" element={<Home products={products} onSelectProduct={goToProduct} />} />
    <Route path="/api/product/:id" element={<ProductDetailsPage onAddToCart={addToCart} />} />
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
}*/










import React, { useEffect, useMemo, useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate, useParams } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import ShoppingCart from "./components/ShoppingCart";
import CheckoutForm from "./components/CheckoutForm";
import OrderConfirmation from "./components/OrderConfirmation";
import OrdersPage from "./components/OrdersPage";

// ✅ Auth imports
import { AuthProvider } from "./context/AuthContext";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Profile from "./components/Profile";
import ProtectedRoute from "./components/ProtectedRoute";

// ✅ Reusable hooks
function useProduct(id) {
  const [product, setProduct] = useState(null);
  useEffect(() => {
    fetch(`http://localhost:8080/api/products/${id}`)
      .then((res) => res.json())
      .then(setProduct)
      .catch(console.error);
  }, [id]);
  return product;
}

function useOrders() {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    fetch("http://localhost:8080/api/orders")
      .then((res) => res.json())
      .then(setOrders)
      .catch(console.error);
  }, []);
  return orders;
}

// ✅ Pages
function Home({ products, onSelectProduct }) {
  return <ProductList products={products} onSelectProduct={onSelectProduct} />;
}

function ProductDetailsPage({ onAddToCart }) {
  const { id } = useParams();
  const product = useProduct(id);
  return product ? <ProductDetail product={product} onAddToCart={onAddToCart} /> : <p>Loading...</p>;
}

function OrdersWrapper() {
  const orders = useOrders();
  return <OrdersPage orders={orders} />;
}

// ✅ App Shell
function AppShell() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((item) => item.id !== id));

  const updateQty = (id, qty) =>
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, qty } : item)));

  const handleCheckout = () => navigate("/checkout");

  const handleOrderSuccess = (order) => {
    setLastOrder(order);
    setCart([]);
    navigate("/order-confirmation");
  };

  const products = useMemo(() => {
    const [list, setList] = useState([]);
    useEffect(() => {
      fetch("http://localhost:8080/api/products")
        .then((res) => res.json())
        .then(setList)
        .catch(console.error);
    }, []);
    return list;
  }, []);

  const goToProduct = (id) => navigate(`/api/product/${id}`);

  return (
    <div>
      <Navbar cartCount={cart.reduce((sum, i) => sum + i.qty, 0)} />
      <Routes>
        <Route path="/" element={<Home products={products} onSelectProduct={goToProduct} />} />
        <Route path="/api/product/:id" element={<ProductDetailsPage onAddToCart={addToCart} />} />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <ShoppingCart
                cartItems={cart}
                onRemove={removeFromCart}
                onUpdateQty={updateQty}
                onCheckout={handleCheckout}
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <CheckoutForm cartItems={cart} onOrderSuccess={handleOrderSuccess} />
            </ProtectedRoute>
          }
        />
        <Route path="/order-confirmation" element={<OrderConfirmation order={lastOrder} />} />

        {/* ✅ Auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* ✅ Protected routes */}
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <OrdersWrapper />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<div style={{ padding: "1rem" }}>Not Found</div>} />
      </Routes>
    </div>
  );
}

// ✅ Wrap with AuthProvider
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AuthProvider>
  );
}
