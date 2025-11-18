import React from "react";
import img from '/1756904346640-images.jfif'
const TrendingProducts = () => {
  // 15 product offers (expanded from 6 to 15)
  const bestOffers = [
    {
      id: 1,
      name: "Organic Mango Pulp",
      originalPrice: 120,
      image: img,
      description: "Fresh and Sweet mango pulp,Perfect for desserts and smoothies."
    },
    {
      id: 2,
      name: "Nitrogenous Fertilizers",
      originalPrice: 550,
      image: "/1756790979928-images (9).jfif",
      description: "Nutritious broken wheat ideal for healthy breakfasts and porridge."
    },
    {
      id: 3,
      name: "Red Mite Erase",
      originalPrice: 110,
      image: "/1756797148982-mito-gold-floriculture-pesticide-500x500.webp",
      description: "100% organic fertilizer that enriches soil and promotes healthy plant growth."
    },
    
  ];
  return (
    <section className="py-10 px-4 sm:px-6 lg:px-10 bg-white">
      <div>
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-green-600">Trending Products</h2>
    
        </div>
        {/* Slider Container */}
        <div className="overflow-hidden relative">
          <div className="flex animate-offers-loop gap-6 px-2">
            {/* First pass */}
            {bestOffers.map((offer,i) => (
              <div
                key={i}
                className="w-64 h-96 flex-shrink-0 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="h-44 flex items-center justify-center p-2">
                  <img
                    src={offer.image}
                    alt={offer.name}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="p-4 flex-grow flex flex-col">
                  <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">{offer.name}</h3>
                  <p className="mt-2 text-sm text-gray-600 flex-grow line-clamp-3">{offer.description}</p>
                  <div className="mt-2">
                    <span className="text-lg font-bold text-[#2E9C3D]">₹{offer.originalPrice}</span>
                  </div>
                  <button className="w-full mt-3 py-2 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors text-sm">
                    View details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* CSS Animation */}
      <style jsx>{`
        @keyframes offersLoop {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%); /* Move left by half (because of duplicate) */
          }
        }
        .animate-offers-loop {
          display: flex;
          width: max-content;
          animation: offersLoop 40s linear infinite;
          will-change: transform;
        }
        .animate-offers-loop:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};
export default TrendingProducts;