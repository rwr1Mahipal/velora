import React from "react";

const Footer = () => {
  return (
    <>
      <section className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 px-4 sm:px-6 md:px-12 lg:px-16 py-12 lg:py-20 bg-[#f2f2f2]">
        <div className="max-w-xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight text-gray-900">
            SUBSCRIBE TO OUR
            <br />
            NEWSLETTER NOW!
          </h2>
          <p className="mt-4 text-base text-gray-600 leading-relaxed">
            Get top Framer components, exclusive freebies, and expert tips delivered to your inbox weekly.
          </p>
        </div>
        <div className="w-full lg:max-w-sm flex flex-col gap-3">
          <input
            type="email"
            placeholder="Enter Your E-mail"
            className="w-full h-12 sm:h-14 px-5 rounded-full border-0 outline-none text-gray-900 bg-white text-sm sm:text-base"
          />
          <button
            type="button"
            className="w-full sm:w-40 h-12 rounded-full bg-black text-white text-sm font-medium hover:bg-gray-800 hover:border-2 hover:border-red-600 hover:text-black transition-all"
          >
            Subscribe
          </button>
          <p className="text-sm text-gray-800">Weekly newsletter. Unsubscribe anytime.</p>
        </div>
      </section>

      <footer className="flex flex-col md:flex-row flex-wrap justify-between gap-10 md:gap-8 px-4 sm:px-6 md:px-12 lg:px-16 py-12 lg:py-20 bg-[#111] text-white">
        <div className="w-full md:max-w-[22%] min-w-[200px]">
          <h3 className="text-xl font-bold mb-2">Velora</h3>
          <h4 className="text-sm font-medium mb-2">Streetwear for the Bold, Built for the Movement.</h4>
          <p className="text-sm text-gray-400 leading-relaxed">
            Inspired by the raw energy of the streets, we create statement pieces that blend style, attitude, and individuality.
          </p>
        </div>
        <div className="w-full md:max-w-[18%] min-w-[140px]">
          <h5 className="text-sm font-semibold mb-4 text-white">Menu</h5>
          <ul className="space-y-2.5 text-sm text-gray-400">
            {["Home", "Shop", "About Us", "Collection", "Category"].map((item) => (
              <li key={item} className="cursor-pointer hover:text-white transition-colors">{item}</li>
            ))}
          </ul>
        </div>
        <div className="w-full md:max-w-[18%] min-w-[140px]">
          <h5 className="text-sm font-semibold mb-4 text-white">Pages</h5>
          <ul className="space-y-2.5 text-sm text-gray-400">
            {["Home", "License", "Changelog", "Style Guide", "Support"].map((item) => (
              <li key={item} className="cursor-pointer hover:text-white transition-colors">{item}</li>
            ))}
          </ul>
        </div>
        <div className="w-full md:max-w-[18%] min-w-[140px]">
          <h5 className="text-sm font-semibold mb-4 text-white">Social</h5>
          <ul className="space-y-2.5 text-sm text-gray-400">
            {["LinkedIn", "Instagram", "Twitter", "Facebook", "Tiktok"].map((item) => (
              <li key={item} className="cursor-pointer hover:text-white transition-colors">{item}</li>
            ))}
          </ul>
        </div>
      </footer>

      <div className="bg-[#111] text-gray-400 text-center py-5 text-xs sm:text-sm border-t border-gray-800">
        © Copyright Velora | Design by Nova | Powered by Webflow
      </div>
    </>
  );
};

export default Footer;
