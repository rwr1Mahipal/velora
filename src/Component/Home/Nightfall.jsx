import React, { useState } from "react";
import img1 from "../../assets/shawdow.jpeg";
import img2 from "../../assets/main.avif";
import img3 from "../../assets/neon.avif";
import img4 from "../../assets/spairing.avif";

const Nightfall = () => {
  const images = [img1, img2, img3, img4];
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImg = images[activeIndex];

  return (
    <div className="min-h-[75vh] sm:min-h-[80vh] flex flex-col lg:flex-row gap-10 lg:gap-16 px-4 sm:px-6 md:px-12 lg:px-16 py-16 sm:py-20 bg-black text-white">
      <div className="flex-1 flex flex-col justify-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
          NIGHTFALL <br /> OVERSIZED <br /> HOODIE
        </h1>

        <p className="mt-5 max-w-md text-gray-200 leading-relaxed">
          A heavyweight, ultra-soft hoodie designed for comfort and style. Featuring a relaxed fit, subtle embroidered detailing, and a faded wash for that perfect worn-in look. Street-ready and built to stand out.
        </p>

        <div className="flex items-center gap-3 mt-5">
          <span className="text-2xl sm:text-3xl font-bold">$89</span>
          <span className="text-lg sm:text-xl text-gray-400 line-through">$99</span>
        </div>

        <button
          type="button"
          className="mt-5 inline-flex items-center justify-center rounded-full h-12 px-6 bg-gray-100 text-black text-sm font-medium hover:bg-white transition-colors"
        >
          Shop now →
        </button>
      </div>

      <div className="flex-1">
        <img
          src={activeImg}
          alt="Nightfall hoodie"
          className="w-full max-h-[500px] sm:max-h-[640px] object-cover rounded-2xl"
        />
        <div className="flex gap-3 mt-4">
          {images.map((img, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`w-16 sm:w-20 h-20 sm:h-[100px] rounded-xl overflow-hidden object-cover transition-all ${
                index === activeIndex
                  ? "opacity-100 scale-105 outline-2 outline-white outline-offset-2"
                  : "opacity-70 hover:opacity-90"
              }`}
            >
              <img src={img} alt={`Thumb ${index + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Nightfall;
