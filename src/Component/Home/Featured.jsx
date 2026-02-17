import React from "react";
import { Link } from "react-router-dom";
import { products } from "../../data/products";

const Featured = () => {
  const featured = products.filter((p) => p.section === "featuredDrops");

  return (
    <div className="w-full flex justify-center px-4 sm:px-6 py-16 sm:py-20 md:py-24" id="featured">
      <div className="w-full max-w-6xl">
        <div className="mb-12 sm:mb-14 md:mb-16">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold italic text-[#121212]">
            Featured Drops: Stand Out, Stay Ahead
          </h1>
          <p className="max-w-xl sm:max-w-2xl text-gray-500 font-medium mt-4 leading-relaxed">
            Exclusive designs, premium materials, and street-ready vibes—these must-have pieces are setting the trend. Get yours before they're gone!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featured.map((item) => (
            <Link
              key={item.slug}
              to={`/product/${item.slug}`}
              className="group w-full rounded-2xl overflow-hidden"
            >
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 bg-black text-white py-1.5 px-3.5 rounded-full text-[11px] tracking-wider uppercase">
                  {item.badge}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">{item.name}</h3>
              <p className="mt-2 text-gray-500 text-sm leading-relaxed font-medium">{item.description}</p>
              <div className="flex items-center gap-2.5 mt-2.5">
                <span className="text-base font-semibold">${item.price}</span>
                <span className="text-sm text-gray-400 line-through">${item.oldPrice}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Featured;
