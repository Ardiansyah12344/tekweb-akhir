import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import Beranda from "./components/Beranda";
import Products from "./pages/Products";
import Checkout from './pages/Checkout'; 
import Payment from "./pages/Payments";
import PesananSaya from "./pages/PesananSaya";
import Contact from "./pages/Contact"; // Import halaman Contact
import "./index.css";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]); // Menyimpan pesanan yang sudah dibayar
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
  const [selectedBank, setSelectedBank] = useState('');

  // Menambahkan item ke keranjang
  const addToCart = (product) => {
    setCartItems((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === product.id);
      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  // Menghapus item dari keranjang
  const removeFromCart = (productId) => {
    setCartItems((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  // Menambahkan pesanan yang telah dibayar
  const addOrder = (order) => {
    setOrders((prevOrders) => [...prevOrders, order]);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/beranda" element={<Beranda />} />
        <Route
          path="/products"
          element={
            <Products
              cartItems={cartItems}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
            />
          }
        />
        <Route
          path="/checkout"
          element={
            <Checkout
              cartItems={cartItems}
              setSelectedPaymentMethod={setSelectedPaymentMethod}
              setSelectedBank={setSelectedBank}
            />
          }
        />
        <Route
          path="/payment"
          element={
            <Payment
              cartItems={cartItems}
              paymentMethod={selectedPaymentMethod}
              bank={selectedBank}
              totalAmount={cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)}
              addOrder={addOrder}
            />
          }
        />
        <Route
          path="/pesanan-saya"
          element={<PesananSaya orders={orders} />} // Pesanan diambil dari state "orders"
        />
        <Route path="/contact" element={<Contact />} /> {/* Tambahkan rute untuk Contact */}
      </Routes>
    </Router>
  );
}

export default App;
