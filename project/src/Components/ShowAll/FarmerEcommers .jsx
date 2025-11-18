// components/FarmerEcommers.jsx
import React from "react";
import { Link } from 'react-router-dom'; // ✅ Added import
import img from '/1756876136980-sonamasuri2-500x500.webp';

const FarmerEcommers = () => {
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
      description: "Combine harvester for multiple crops with minimal grain loss."
    }
  ];

  return (
    <section className="py-10 px-4 sm:px-6 lg:px-10 bg-white">
      <div>
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-green-600">Farmer's Popular-Choice</h2>
          <p className="mt-2 text-base text-gray-600">Premium farming products at unbeatable prices</p>
        </div>

        {/* Slider Container */}
        <div className="overflow-hidden relative">
          <div className="flex animate-offers-loop gap-6 px-2">
            {bestOffers.map((offer) => (
              <div
                key={offer.id} // ✅ Use unique `id` instead of `i`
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
                  <Link
                    to={`/farmerproducts/${offer.id}`}
                    state={{ product: offer }}
                    className="mt-3 py-2 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg text-center text-sm"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ✅ Fixed: Removed 'jsx' attribute */}
      <style>
        {`
          @keyframes offersLoop {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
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
        `}
      </style>
    </section>
  );
};

export default FarmerEcommers;