import React from "react";
import { Link } from "react-router-dom";
import heroBg from "../../assets/hero.png";

const Hero = () => {
  const stats = [
    { num: "01", label: "Community-Driven Culture" },
    { num: "02", label: "Future-Ready Fashion" },
    { num: "03", label: "Art Meets Attitude" },
    { num: "04", label: "Built for the Streets" },
  ];

  return (
    <section
      className="relative w-full min-h-[85vh] sm:min-h-[80vh] flex flex-col overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Main content - flex-1 so it takes space, strip stays at bottom */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 md:px-12 lg:px-16 pt-20 sm:pt-24 pb-36 sm:pb-40 md:pb-44">
        <div className="max-w-6xl w-full">
          <div className="max-w-2xl mx-auto lg:mx-0 lg:max-w-xl text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-[3.5rem] font-extrabold leading-[1.15] text-black">
              Elevate Your Style <br /> with Velora
            </h1>
            <p className="mt-4 sm:mt-5 text-lg sm:text-xl md:text-2xl text-black leading-relaxed max-w-md mx-auto lg:mx-0">
              Discover the fusion of streetwear and high fashion. Unleash your boldness with our exclusive collections.
            </p>
            <div className="mt-6 sm:mt-8 flex justify-center lg:justify-start">
              <Link
                to="/#featured"
                className="inline-flex items-center justify-center w-full sm:w-auto min-w-[200px] sm:min-w-[280px] h-11 sm:h-12 rounded-full bg-black text-white text-sm sm:text-base font-medium border-2 border-transparent hover:bg-white hover:text-black hover:border-red-600 hover:-translate-y-0.5 transition-all duration-200"
              >
                Shop Now
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom strip - grid so it wraps cleanly on all screens */}
      <div className="absolute left-0 right-0 bottom-0 px-4 sm:px-6 md:px-12 lg:px-16 py-4 sm:py-5 md:py-6 bg-black/40 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 text-white">
          {stats.map((item) => (
            <div
              key={item.num}
              className="text-center lg:text-left text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl"
            >
              <span className="block font-bold text-white mb-0.5">{item.num}</span>
              <span className="text-white/95">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
