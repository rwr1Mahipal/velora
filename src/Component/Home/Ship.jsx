import React from "react";
import Tshirt from "../../assets/tshirt.jpg";
import HeroImg from "../../assets/hero.png";

function Ship() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-16 lg:py-20">
      <div className="max-w-3xl mb-10 sm:mb-12 md:mb-14">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">
          SHIP YOUR WEBSITE QUICKLY WITH FRAMEBLOX
        </h1>
        <p className="mt-3 sm:mt-4 text-base text-gray-600 leading-relaxed">
          Use prebuilt templates and components for a professional, stunning look.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
        <div className="rounded-[28px] overflow-hidden">
          <img src={HeroImg} alt="Fashion" className="w-full h-full object-cover block" />
        </div>

        <div className="rounded-[28px] bg-black text-white p-6 sm:p-8 flex flex-col justify-center items-center gap-5 text-center">
          <h2 className="text-xl sm:text-2xl font-bold">Built by the Streets, Made for You</h2>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            From the streets to your style — our journey is all about expression.
          </p>
          <button
            type="button"
            className="rounded-full px-6 py-3 bg-white text-black text-sm font-medium hover:bg-gray-100 border-2 border-transparent hover:border-red-600 transition-all"
          >
            Shop now
          </button>
        </div>

        <div className="rounded-[28px] bg-[#ededed] p-6 sm:p-8 flex flex-col justify-center items-center gap-5 text-center">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900">Elevate Your Street Game</h3>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Explore drops and signature pieces designed for the culture.
          </p>
          <button
            type="button"
            className="rounded-full px-6 py-3 bg-black text-white text-sm font-medium hover:bg-white hover:text-black border-2 border-transparent hover:border-red-600 transition-all"
          >
            Shop collections
          </button>
        </div>

        <div className="rounded-[28px] overflow-hidden">
          <img src={Tshirt} alt="T-shirt" className="w-full h-full object-cover block" />
        </div>
      </div>

      <div className="mt-16 sm:mt-20 md:mt-24 flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-16">
        <div>
          <p className="text-xl sm:text-2xl text-gray-800">Streetwear with a Story</p>
          <h1 className="mt-3 sm:mt-4 text-3xl sm:text-4xl md:text-5xl font-black leading-tight text-gray-900">
            WEAR THE <br /> MOVEMENT, <br /> BREAK THE <br /> MOLD.
          </h1>
        </div>
        <div className="max-w-md lg:max-w-lg">
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Born from the pulse of the streets, our brand is a tribute to the rebels, the dreamers, and the rule-breakers who shape the culture. Inspired by the raw energy of city life—graffiti-covered alleys, underground music scenes, and late-night skate sessions—we craft streetwear that speaks to individuality and self-expression.
          </p>
          <button
            type="button"
            className="mt-6 rounded-full px-8 py-3 bg-black text-white text-sm font-medium hover:bg-white hover:text-black border-2 border-transparent hover:border-red-600 transition-all"
          >
            Get it now
          </button>
        </div>
      </div>
    </div>
  );
}

export default Ship;
