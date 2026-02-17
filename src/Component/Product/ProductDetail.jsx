import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getProductBySlug } from "../../data/products";
import { useCart } from "../../context/CartContext.jsx";

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = getProductBySlug(slug);
  const { addToCart } = useCart();

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4 bg-[#0b0b0b] text-white">
        <h1 className="text-2xl font-semibold tracking-tight">Product not found</h1>
        <Link to="/" className="px-6 py-2 rounded-full bg-white text-black text-sm font-medium hover:bg-gray-100">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] bg-gradient-to-b from-[#050507] via-[#050507] to-[#111827] text-white px-4 sm:px-6 lg:px-16 py-16">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Left - Text */}
        <div className="space-y-6">
          <button
            onClick={() => navigate(-1)}
            className="mb-4 inline-flex items-center gap-2 text-xs text-gray-400 hover:text-white transition"
          >
            <span className="inline-block h-[1px] w-8 bg-gray-600" />
            Back
          </button>

          <span className="inline-flex items-center px-3 py-1 rounded-full bg-white text-black text-[10px] tracking-[0.2em] uppercase">
            {product.badge} DROP
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-tight tracking-tight">
            {product.name}
          </h1>

          <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-xl">
            {product.description}
          </p>

          <div className="flex items-end gap-3">
            <span className="text-3xl font-semibold">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-sm text-gray-500 line-through">
              ${product.oldPrice.toFixed(2)}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={() => {
                addToCart(product);
                navigate("/cart");
              }}
              className="inline-flex items-center justify-center px-10 h-11 rounded-full bg-white text-black text-xs font-semibold tracking-[0.18em] uppercase hover:bg-transparent hover:text-white hover:border hover:border-white transition"
            >
              Add to Cart
            </button>
            <div className="flex items-center gap-2 text-[11px] text-gray-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              In stock · Limited drop
            </div>
          </div>

          <div className="pt-4 grid grid-cols-3 gap-4 text-xs text-gray-400">
            <div>
              <p className="font-medium text-white mb-1">Shipping</p>
              <p>Free worldwide over $150</p>
            </div>
            <div>
              <p className="font-medium text-white mb-1">Returns</p>
              <p>30-day hassle-free returns</p>
            </div>
            <div>
              <p className="font-medium text-white mb-1">Fabric</p>
              <p>Heavyweight cotton blend</p>
            </div>
          </div>
        </div>

        {/* Right - Image */}
        <div className="relative">
          <div className="absolute -inset-6 bg-gradient-to-tr from-[#22c1c3] via-[#ff0080] to-[#f6ff00] opacity-20 blur-3xl rounded-[36px]" />
          <div className="relative rounded-[30px] overflow-hidden bg-[#050509] border border-white/5 shadow-[0_40px_120px_rgba(0,0,0,0.7)]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full max-h-[540px] object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

