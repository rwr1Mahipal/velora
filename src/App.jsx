import React from "react";
import Navbar from "./Component/Header/Navbar";
import Footer from "./Component/Footer/Footer";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Login from "./Component/Auth/Login";
import Home from "./Component/Home/Home";
import ProductDetail from "./Component/Product/ProductDetail";
import CartPage from "./Component/Cart/CartPage";
import Checkout from "./Component/Cart/Checkout";
import { useAuth } from "./context/AuthContext";

const AppLayout = () => (
  <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/product/:slug" element={<ProductDetail />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/login" element={<Navigate to="/" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    <Footer />
  </>
);

const App = () => {
  const { isLoggedIn } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        {!isLoggedIn ? (
          <Route path="*" element={<Login />} />
        ) : (
          <Route path="*" element={<AppLayout />} />
        )}
      </Routes>
    </BrowserRouter>
  );
};

export default App;
