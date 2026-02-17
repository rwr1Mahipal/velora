import React, { useState } from "react";
import { useNavigate, Link, Navigate } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";
import jsPDF from "jspdf";

const Checkout = () => {
  const navigate = useNavigate();
  const { items } = useCart();
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const showPayment = true;
  const [selectedMethod, setSelectedMethod] = useState("card");

  if (items.length === 0) return <Navigate to="/cart" replace />;
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [postal, setPostal] = useState("");

  const handleDownloadPdf = () => {
    if (!email || !street || !city || !postal) {
      alert("Please fill your email and full address before continuing.");
      return;
    }

    const now = new Date();
    const orderId = `VEL-${now.getFullYear().toString().slice(-2)}${(
      now.getMonth() + 1
    )
      .toString()
      .padStart(2, "0")}${now
      .getDate()
      .toString()
      .padStart(2, "0")}-${now
      .getTime()
      .toString()
      .slice(-4)}`;
    const dateStr = now.toLocaleString();

    const doc = new jsPDF();

    // Card background
    doc.setFillColor(248, 249, 252);
    doc.roundedRect(10, 10, 190, 277, 4, 4, "F");

    // Header / Brand
    doc.setFontSize(20);
    doc.setTextColor(17, 24, 39);
    doc.text("VELORA", 20, 24);

    doc.setFontSize(11);
    doc.setTextColor(107, 114, 128);
    doc.text("Streetwear for the bold, built for the movement.", 20, 30);

    // Order info
    doc.setDrawColor(229, 231, 235);
    doc.line(20, 34, 190, 34);

    doc.setTextColor(55, 65, 81);
    doc.setFontSize(11);
    doc.text(`Order ID: ${orderId}`, 20, 42);
    doc.text(`Placed on: ${dateStr}`, 20, 48);

    // Customer block
    doc.setFontSize(12);
    doc.setTextColor(17, 24, 39);
    doc.text("Customer & Shipping", 20, 60);

    doc.setFontSize(11);
    doc.setTextColor(75, 85, 99);
    doc.text(`Email: ${email}`, 20, 68);
    doc.text(
      `Name: ${`${firstName || ""} ${lastName || ""}`.trim()}`,
      20,
      74
    );
    doc.text("Address:", 20, 82);
    doc.text(street, 20, 88);
    doc.text(`${city} - ${postal}`, 20, 94);

    // Items block
    doc.setFontSize(12);
    doc.setTextColor(17, 24, 39);
    doc.text("Order Summary", 20, 108);

    doc.setFontSize(11);
    doc.setTextColor(75, 85, 99);

    let y = 116;
    items.forEach((item) => {
      doc.text(`• ${item.name}`, 22, y);
      doc.text(`$${item.price.toFixed(2)}`, 160, y);
      y += 8;
    });

    doc.setDrawColor(229, 231, 235);
    doc.line(20, y + 2, 190, y + 2);

    doc.setFontSize(11);
    doc.setTextColor(17, 24, 39);
    doc.text("Subtotal", 20, y + 10);
    doc.text(`$${subtotal.toFixed(2)}`, 160, y + 10);

    // Order tracking timeline
    const baseY = y + 26;
    doc.setFontSize(12);
    doc.text("Order Tracking", 20, baseY);

    const steps = [
      "Order Placed",
      "Packed at Warehouse",
      "Shipped",
      "Out for Delivery",
      "Delivered (estimated soon)",
    ];

    doc.setFontSize(10);
    doc.setTextColor(55, 65, 81);

    let stepY = baseY + 8;
    steps.forEach((step, index) => {
      // status dot
      if (index <= 2) {
        doc.setFillColor(34, 197, 94); // green for completed
      } else {
        doc.setFillColor(209, 213, 219); // gray for upcoming
      }
      doc.circle(22, stepY - 2, 1.5, "F");

      // vertical line (except after last)
      if (index < steps.length - 1) {
        doc.setDrawColor(209, 213, 219);
        doc.line(22, stepY - 0.5, 22, stepY + 6);
      }

      doc.text(step, 28, stepY);
      stepY += 10;
    });

    doc.save(`${orderId}.pdf`);
  };

  return (
    <div className="min-h-[80vh] bg-[#f5f5f5] px-4 py-10">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="px-6 sm:px-8 py-6 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
              Checkout
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Streetwear for the bold, built for the movement.
            </p>
          </div>
          <button
            onClick={() => navigate(-1)}
            className="text-xs uppercase tracking-[0.2em] text-gray-400 hover:text-black"
          >
            Back
          </button>
        </div>

        <div className="grid md:grid-cols-5 gap-0">
          {/* Left: Form */}
          <div className="md:col-span-3 px-6 sm:px-8 py-8 space-y-6 border-b md:border-b-0 md:border-r border-gray-100">
            <div className="space-y-2">
              <h2 className="text-sm font-medium tracking-tight">
                Contact information
              </h2>
              <p className="text-xs text-gray-500">
                You can keep this as UI only – no real submission needed.
              </p>
            </div>

            <div className="space-y-4">
              <input
                type="email"
                placeholder="Email address"
                className="w-full h-11 rounded-full border border-gray-200 px-4 text-sm outline-none focus:border-black"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="First name"
                  className="flex-1 min-w-0 h-11 rounded-full border border-gray-200 px-4 text-sm outline-none focus:border-black"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Last name"
                  className="flex-1 min-w-0 h-11 rounded-full border border-gray-200 px-4 text-sm outline-none focus:border-black"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
              <input
                type="text"
                placeholder="Street address"
                className="w-full h-11 rounded-full border border-gray-200 px-4 text-sm outline-none focus:border-black"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
              />
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="City"
                  className="flex-1 min-w-0 h-11 rounded-full border border-gray-200 px-4 text-sm outline-none focus:border-black"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Postal code"
                  className="flex-1 min-w-0 h-11 rounded-full border border-gray-200 px-4 text-sm outline-none focus:border-black"
                  value={postal}
                  onChange={(e) => setPostal(e.target.value)}
                />
              </div>
            </div>

            {/* Place Order button hata diya, sirf payment + Continue se PDF milegi */}
          </div>

          {/* Right: Summary */}
          <div className="md:col-span-2 px-6 sm:px-8 py-8 space-y-6 bg-[#fafafa]">
            <h2 className="text-sm font-medium tracking-tight">Order summary</h2>

            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>Shipping</span>
              <span>Calculated at next step</span>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-200">
              <span className="text-sm font-medium">Total</span>
              <span className="text-base font-semibold">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            {showPayment && (
              <div className="mt-4 space-y-3">
                <h3 className="text-xs font-medium tracking-tight">
                  Payment method
                </h3>
                <div className="space-y-2 text-xs">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={selectedMethod === "card"}
                      onChange={() => setSelectedMethod("card")}
                    />
                    <span>Credit / Debit Card</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      value="upi"
                      checked={selectedMethod === "upi"}
                      onChange={() => setSelectedMethod("upi")}
                    />
                    <span>UPI / Wallet</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={selectedMethod === "cod"}
                      onChange={() => setSelectedMethod("cod")}
                    />
                    <span>Cash on Delivery</span>
                  </label>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-[11px] text-gray-600">
                  {selectedMethod === "card" && (
                    <div className="space-y-2">
                      <input
                        type="text"
                        placeholder="Card number"
                        className="w-full h-8 rounded-full border border-gray-200 px-3 text-[11px] outline-none focus:border-black"
                      />
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="flex-1 min-w-0 h-8 rounded-full border border-gray-200 px-3 text-[11px] outline-none focus:border-black"
                        />
                        <input
                          type="text"
                          placeholder="CVV"
                          className="flex-1 min-w-0 h-8 rounded-full border border-gray-200 px-3 text-[11px] outline-none focus:border-black"
                        />
                      </div>
                    </div>
                  )}
                  {selectedMethod === "upi" && (
                    <input
                      type="text"
                      placeholder="UPI ID (example@upi)"
                      className="w-full h-8 rounded-full border border-gray-200 px-3 text-[11px] outline-none focus:border-black"
                    />
                  )}
                  {selectedMethod === "cod" && (
                    <p>Pay in cash when your order is delivered.</p>
                  )}
                </div>

                <button
                  onClick={handleDownloadPdf}
                  className="w-full h-9 rounded-full bg-black text-white text-[10px] font-semibold tracking-[0.2em] uppercase mt-2"
                >
                  Continue
                </button>
              </div>
            )}

            <p className="mt-4 text-[11px] text-gray-500">
              This checkout is a front-end demo, inspired by the Velora template.
            </p>

            <Link
              to="/"
              className="inline-flex text-[11px] text-gray-500 underline underline-offset-2"
            >
              Return to home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

