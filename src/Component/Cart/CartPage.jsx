import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";

const CartPage = () => {
  const navigate = useNavigate();
  const { items, removeFromCart } = useCart();
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[#f5f5f5] px-4">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <h2 className="text-lg font-semibold tracking-tight">Your Cart</h2>
          <button
            onClick={() => navigate(-1)}
            className="text-xs uppercase tracking-[0.2em] text-gray-400 hover:text-black transition"
          >
            Close
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-6 space-y-6">
          {items.length > 0 ? (
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <div
                  key={item.slug}
                  className="flex items-center gap-4 border-b last:border-b-0 border-gray-100 pb-4 last:pb-0"
                >
                  <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gray-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-medium">{item.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">
                      Limited drop · Streetwear
                    </p>
                    <button
                      onClick={() => removeFromCart(item.slug)}
                      className="mt-2 text-xs text-gray-400 underline underline-offset-2 hover:text-black"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="text-sm font-semibold">${item.price}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center text-sm text-gray-500">
              No items found.
            </div>
          )}

          {/* Subtotal */}
          <div className="flex items-center justify-between border-t border-gray-100 pt-4">
            <span className="text-sm text-gray-500">Subtotal</span>
            <span className="text-base font-semibold">
              ${subtotal.toFixed(2)}
            </span>
          </div>

          {/* Pay with browser */}
          <div className="rounded-2xl border border-dashed border-gray-200 px-4 py-3 text-xs text-gray-500">
            Pay with browser.
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3 pt-2">
            <button
              disabled={items.length === 0}
              onClick={() => items.length > 0 && navigate("/checkout")}
              className={`w-full h-11 rounded-full text-xs font-semibold tracking-[0.18em] uppercase ${
                items.length > 0
                  ? "bg-black text-white hover:bg-gray-900"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              Continue to Checkout
            </button>
            <Link
              to="/"
              className="w-full h-11 rounded-full border border-gray-200 text-xs font-semibold tracking-[0.18em] uppercase flex items-center justify-center text-gray-700"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;

