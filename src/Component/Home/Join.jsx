import React from "react";
import { Link } from "react-router-dom";
import heroImg from "../../assets/join.avif";

const Join = () => {
  return (
    <div
      className="min-h-[70vh] sm:min-h-[85vh] w-[96%] max-w-7xl mx-auto rounded-3xl sm:rounded-[36px] bg-cover bg-center relative flex items-center justify-center overflow-hidden my-8 sm:my-12"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="absolute inset-0 bg-black/55" />
      <div className="relative z-10 text-center text-white max-w-2xl px-5 py-6">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight mb-4">
          Join the Movement <br /> Wear the Future.
        </h1>
        <p className="text-gray-200 text-sm sm:text-base leading-relaxed mb-6">
          Streetwear designed for those who break the mold. Limited drops, bold designs, and premium quality—don't miss out.
        </p>
        <Link
          to="/#featured"
          className="inline-flex items-center gap-2 bg-white text-black py-3.5 px-6 rounded-full text-sm sm:text-base font-medium hover:scale-105 transition-transform"
        >
          Shop now <span>→</span>
        </Link>
      </div>
    </div>
  );
};

export default Join;
