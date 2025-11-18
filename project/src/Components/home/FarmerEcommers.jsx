import React, { useState } from "react";
import img from '/1756876136980-sonamasuri2-500x500.webp'
const FarmerEcommers = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [showHint, setShowHint] = useState(false);
  
  // 15 product offers (expanded from 6 to 15)
  const bestOffers = [
    {
      id: 1,
      name: "Sonammasuri Rice",
      originalPrice: 499,
      image: img,
      description: "Premium quality rice with excellent texture and aroma, perfect for daily meals."
    },
    {
      id: 2,
      name: "Broken Wheat(Dalia)",
      originalPrice: 249,
      image: "/1756803104889-dalia-500x500.webp",
      description: "Nutritious broken wheat ideal for healthy breakfasts and porridge."
    },
    {
      id: 3,
      name: "Saferoot Organic Fertilizer",
      originalPrice: 180,
      image: "/1756790332992-organic-fertilizer-vermicompost-500x500.webp",
      description: "100% organic fertilizer that enriches soil and promotes healthy plant growth."
    },
    {
      id: 4,
      name: "GrainGaurd Bio-fertilizer",
      originalPrice: 2999,
      image: "/1756790572492-images (6).jfif",
      description: "Advanced bio-fertilizer formulation for improved crop yield and soil health."
    },
    {
      id: 5,
      name: "phosphatic fertilizer",
      originalPrice: 320,
      image: "/1756790826262-images (8).jfif",
      description: "High-quality phosphatic fertilizer to enhance root development and flowering."
    },
    {
      id: 6,
      name: "FungiShield Max",
      originalPrice: 899,
      image: "/1756793394004-fungicides-500x500.webp",
      description: "Effective fungicide that protects crops from fungal diseases and infections."
    },
    {
      id: 7,
      name: "MYcoGaurd Pro",
      originalPrice: 550,
      image: "/1756793823225-proxam-insecticides-500x500.webp",
      description: "Professional-grade insecticide for comprehensive pest control in agriculture."
    },
    {
      id: 8,
      name: "RatGone Max",
      originalPrice: 1800,
      image: "/1756795669106-images (25).jfif",
      description: "Powerful rodent control solution to protect crops and stored grains."
    },
    {
      id: 9,
      name: "AcroShield Pro",
      originalPrice: 220,
      image: "/1756796886009-acetamiprid-20-sp-agriculture-pesticides.jpeg",
      description: "Advanced pesticide formulation for effective pest management in large farms."
    },
    {
      id: 10,
      name: "FieldMax Combine Harvister",
      originalPrice: 1050000,
      image: "/1756797416654-MULTI-CROP-HARVESTER.jpg",
      description: " combine harvester for multiple crops with minimal grain loss."
    },
  ];

  const handleArrowClick = () => {
    setIsPaused(!isPaused);
    setShowHint(true);
    setTimeout(() => setShowHint(false), 2000);
  };

  return (
    <section className="px-4 sm:px-6 lg:px-10 bg-white">
      <div>
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-green-600">Farmer's Popular-Choice</h2>
          <p className="mt-2 text-base text-gray-600">Premium farming products at unbeatable prices</p>
        </div>
        
        {/* Slider Container */}
        <div className="overflow-hidden relative rounded-xl p-4 mb-12">
          {/* Left Arrow */}
          <button
            onClick={handleArrowClick}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center bg-white shadow-lg rounded-full border border-gray-200 hover:bg-gray-50 transition"
            aria-label="Pause auto-scroll"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          {/* Right Arrow */}
          <button
            onClick={handleArrowClick}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center bg-white shadow-lg rounded-full border border-gray-200 hover:bg-gray-50 transition"
            aria-label="Pause auto-scroll"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          
          {/* Tooltip */}
          {showHint && (
            <div className="absolute top-2 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-3 py-1 rounded-md shadow-lg z-10 animate-fade-in-out">
              Auto-scroll {isPaused ? 'paused' : 'resumed'}
            </div>
          )}
          
          <div className={`flex gap-6 ${isPaused ? 'paused' : 'animate-offers-loop'} px-2`}>
            {/* First set */}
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
            
            {/* Duplicate set for infinite scroll */}
            {bestOffers.map((offer,i) => (
              <div
                key={`duplicate-${i}`}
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
        .paused {
          animation-play-state: paused;
        }
        .animate-fade-in-out {
          animation: fadeOut 2s forwards;
        }
        @keyframes fadeOut {
          0% { opacity: 1; }
          100% { opacity: 0; }
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};
export default FarmerEcommers;