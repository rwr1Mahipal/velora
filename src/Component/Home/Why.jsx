import React from "react";

const Why = () => {
  const features = [
    { icon: "🚚", title: "Free Delivery", desc: "Get your streetwear fast and free, with no extra shipping costs on all orders." },
    { icon: "💳", title: "100% Secure Payment", desc: "Shop with confidence using encrypted, safe, and trusted payment methods." },
    { icon: "↩️", title: "30 Days Return", desc: "Not the perfect fit? No worries. Return or exchange hassle-free within 30 days." },
    { icon: "❓", title: "24/7 Support", desc: "Got questions? Our team is here for you anytime, anywhere." },
  ];

  return (
    <section className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-16 px-4 sm:px-6 md:px-12 lg:px-16 py-16 sm:py-20">
      <div className="lg:max-w-[40%] flex flex-col justify-center">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4">
          Why Shop With Us?
        </h2>
        <p className="text-gray-600 leading-relaxed text-base sm:text-lg">
          We've got you covered with hassle-free shopping, top-tier service, and guarantees that keep you confident in every purchase.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:max-w-[55%]">
        {features.map((item) => (
          <div key={item.title} className="text-left">
            <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-xl mb-3">
              {item.icon}
            </div>
            <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1.5">{item.title}</h4>
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Why;
