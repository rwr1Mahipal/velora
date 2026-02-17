import React, { useState } from "react";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { items } = useCart();
  const { logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const count = items.length;

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Shop", to: "/" },
    { label: "About Us", to: "/" },
    { label: "Collection", to: "/" },
    { label: "Category", to: "/" },
  ];

  return (
    <nav className="relative w-full h-14 sm:h-16 md:h-[70px] sticky top-0 z-20 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] flex items-center justify-between px-4 sm:px-6 md:px-8 lg:px-12">
      <Link
        to="/"
        className="text-lg sm:text-xl md:text-2xl font-extrabold tracking-[0.2em] text-black hover:opacity-80 transition-opacity"
      >
        VELORA
      </Link>

      <ul className="hidden md:flex items-center gap-5 lg:gap-7 text-sm text-gray-600">
        {navLinks.map((item) => (
          <li key={item.label}>
            <Link
              to={item.to}
              className="relative after:absolute after:left-0 after:bottom-[-6px] after:h-0.5 after:bg-black after:w-0 after:transition-[width] hover:after:w-full"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-3 sm:gap-4">
        <Link
          to="/cart"
          className="relative p-1.5 text-lg text-gray-700 hover:text-black transition-colors"
        >
          <FaShoppingCart />
          {count > 0 && (
            <span className="absolute -top-0.5 -right-1 min-w-[18px] h-[18px] flex items-center justify-center bg-black text-white text-[10px] font-medium rounded-full px-1">
              {count > 99 ? "99+" : count}
            </span>
          )}
        </Link>
        <button
          type="button"
          onClick={logout}
          className="p-1.5 text-lg text-gray-700 hover:text-black transition-colors"
          aria-label="Logout"
        >
          <FaUser />
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-xl text-gray-700"
          aria-label="Menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-100 md:hidden py-4 px-4">
          <ul className="flex flex-col gap-3 text-sm text-gray-600">
            {navLinks.map((item) => (
              <li key={item.label}>
                <Link to={item.to} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
