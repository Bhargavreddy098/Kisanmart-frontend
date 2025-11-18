// components/BestOffers.jsx
import React, { useState, useRef, useEffect } from "react";

const BestOffers = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [cardWidthWithGap, setCardWidthWithGap] = useState(0); // For precise scroll
  const sliderRef = useRef(null);
  const touchStartRef = useRef(0);

  const bestOffers = [
    {
      id: 1,
      description: "High-yield wheat seeds for better harvests and improved grain quality.",
      name: "High-Yield Wheat Seeds",
      originalPrice: 499,
      discountedPrice: 399,
      image: "/1756793993878-1.jpg",
    },
    {
      id: 2,
      description: "It promotes steady growth, improves grain quality, and is ideal for porridge-grade and diabetic-friendly wheat varieties.",
      name: "Organic Cow Manure Fertilizer",
      originalPrice: 249,
      discountedPrice: 199,
      image: "/1756790125703-Kudzuseeds_SoilBoost_07.webp",
    },
    {
      id: 3,
      description: "A natural pesticide derived from neem oil, effective against pests without harming crops or soil.",
      name: "Neem-Based Pesticide",
      originalPrice: 180,
      discountedPrice: 149,
      image: "/1756791168090-A806e0c04f70242d3b81b0f588f1b2b25I.avif",
    },
    {
      id: 4,
      description: "Efficient water-saving irrigation system for consistent crop watering with minimal waste.",
      name: "Drip Irrigation Kit (50m)",
      originalPrice: 2999,
      discountedPrice: 2499,
      image: "/1756793003351-1692595394196-20230821081625-600x600.jpg",
    },
    {
      id: 5,
      description: "Rich in organic matter, improves soil fertility and enhances plant resistance to diseases.",
      name: "Castor Cake Organic Fertilizer",
      originalPrice: 320,
      discountedPrice: 279,
      image: "/1756793201111-Pesticide-Weed-Control-Herbicide-Price-of-Pendimethalin.avif",
    },
    {
      id: 6,
      description: "Lightweight, durable sprayer for efficient application of pesticides and fertilizers.",
      name: "Handheld Sprayer 16L",
      originalPrice: 899,
      discountedPrice: 699,
      image: "/1756793630201-shield-larva-controller-1666072139277.jpg",
    },
    {
      id: 7,
      description: "Premium basmati rice seeds for long-grain, aromatic rice with excellent cooking quality.",
      name: "Basmati Rice Seeds",
      originalPrice: 550,
      discountedPrice: 450,
      image: "/1756794183986-new-product-250x250 (1).webp",
    },
    {
      id: 8,
      description: "High-nitrogen fertilizer essential for rapid plant growth and green leaf development.",
      name: "Urea Fertilizer 50kg",
      originalPrice: 1800,
      discountedPrice: 1600,
      image: "/1756794331593-images (22).jfif",
    },
    {
      id: 9,
      description: "Heavy-duty sprayer for large farms, compatible with tractors for wide-area coverage.",
      name: "Tractor Mounted Sprayer",
      originalPrice: 85000,
      discountedPrice: 79999,
      image: "/1756796477277-1744711.webp",
    },
    {
      id: 10,
      description: "Organic liquid extract from earthworm castings, boosts soil health and plant immunity.",
      name: "Bio Pesticide - Vermiwash",
      originalPrice: 220,
      discountedPrice: 180,
      image: "/1756796642529-23800003-250x250.webp",
    },
    {
      id: 11,
      description: "Hybrid tomato seeds for high yield, disease resistance, and excellent fruit quality.",
      name: "Tomato Hybrid Seeds",
      originalPrice: 199,
      discountedPrice: 159,
      image: "/1756797925381-bt-mite-trap-uk-crown-copyright-courtesy-of-ferascience-photo-library.jpg",
    },
    {
      id: 12,
      description: "Balanced NPK fertilizer for all crops, supports healthy root, stem, and fruit development.",
      name: "NPK 19-19-19 Fertilizer",
      originalPrice: 420,
      discountedPrice: 350,
      image: "/1756802775879-fresh-wheat-atta-500x500.webp",
    },
    {
      id: 13,
      description: "Solar-powered water pump for reliable irrigation without electricity or fuel.",
      name: "Solar Water Pump 1HP",
      originalPrice: 45000,
      discountedPrice: 41000,
      image: "/1756802925829-71Jqij6YgVL._UF350,350_QL80_.jpg",
    },
    {
      id: 14,
      description: "Effective herbicide for controlling weeds in crops, safe when used as directed.",
      name: "Herbicide - Glyphosate 41%",
      originalPrice: 300,
      discountedPrice: 249,
      image: "/1756879900802-116271995_4447113461967311_125457505687247752_o.jpg",
    },
    {
      id: 15,
      description: "Durable poly tunnel kit for greenhouse farming, protects crops from weather and pests.",
      name: "Greenhouse Poly Tunnel Kit",
      originalPrice: 65000,
      discountedPrice: 59999,
      image: "/products/greenhouse.jpg",
    },
  ];

  // 💡 Calculate card width + gap after render
  useEffect(() => {
    const calculateCardWidth = () => {
      if (!sliderRef.current || sliderRef.current.children.length === 0) return;

      const firstCard = sliderRef.current.children[0];
      const computedStyle = window.getComputedStyle(firstCard);
      const marginRight = parseFloat(computedStyle.marginRight || computedStyle.getPropertyValue('margin-right')) || 0;

      const cardWidth = firstCard.offsetWidth;
      setCardWidthWithGap(cardWidth + marginRight);
    };

    calculateCardWidth();
    window.addEventListener('resize', calculateCardWidth);

    return () => window.removeEventListener('resize', calculateCardWidth);
  }, []);

  // 🔄 Scroll Functions
  const scrollLeft = () => {
    if (!sliderRef.current || cardWidthWithGap === 0) return;
    setIsPaused(true); // Pause auto-scroll when manually navigating
    setShowHint(true);
    setTimeout(() => setShowHint(false), 2000);
    sliderRef.current.scrollBy({ left: -cardWidthWithGap, behavior: 'smooth' });
  };

  const scrollRight = () => {
    if (!sliderRef.current || cardWidthWithGap === 0) return;
    setIsPaused(true);
    setShowHint(true);
    setTimeout(() => setShowHint(false), 2000);
    sliderRef.current.scrollBy({ left: cardWidthWithGap, behavior: 'smooth' });
  };

  // ✋ Touch swipe (unchanged)
  const handleTouchStart = (e) => {
    touchStartRef.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    if (!sliderRef.current) return;
    const touchEnd = e.touches[0].clientX;
    const diff = touchStartRef.current - touchEnd;
    if (Math.abs(diff) > 50) {
      if (!isPaused) setIsPaused(true);
      sliderRef.current.scrollLeft += diff;
      touchStartRef.current = touchEnd;
    }
  };

  return (
    <section className="px-4 sm:px-6 lg:px-10 bg-white relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-green-600">Best Offers</h2>
          <p className="mt-2 text-base text-gray-700">Premium farming products at unbeatable prices</p>
        </div>

        {/* Slider Container */}
        <div className="relative overflow-hidden rounded-xl bg-white p-4 mb-12">
          {/* 👈 Left Arrow */}
          <button
            onClick={scrollLeft}
            className="hidden sm:block absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center bg-white shadow-lg rounded-full border border-green-200 hover:bg-green-50 transition"
            aria-label="Scroll left"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* 👉 Right Arrow */}
          <button
            onClick={scrollRight}
            className="hidden sm:block absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center bg-white shadow-lg rounded-full border border-green-200 hover:bg-green-50 transition"
            aria-label="Scroll right"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Tooltip */}
          {showHint && (
            <div className="absolute top-2 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-3 py-1 rounded-md shadow-lg z-10 animate-fade-in-out">
              Manual scroll
            </div>
          )}

          {/* Scroll Track */}
          <div
            ref={sliderRef}
            className={`flex gap-4 sm:gap-6 animate-scroll ${isPaused ? 'paused' : ''} touch-pan-x`}
            style={{ width: 'max-content' }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* First set */}
            {bestOffers.map((offer) => (
              <div
                key={offer.id}
                className="flex-shrink-0 w-[260px] sm:w-64 h-80 bg-white rounded-xl shadow-md transition-all duration-300 flex flex-col"
              >
                <div className="h-40 overflow-hidden rounded-t-xl">
                  <img
                    src={offer.image}
                    alt={offer.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = "/fallback-image.png";
                    }}
                  />
                </div>
                <div className="flex-1 p-4 flex flex-col">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-800 line-clamp-2">{offer.name}</h3>
                  <p className="mt-1 text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3">{offer.description}</p>
                  <div className="mt-2 flex items-center space-x-2">
                    <span className="text-lg font-bold text-[#2E9C3D]">₹{offer.discountedPrice}</span>
                    <span className="text-sm text-gray-500 line-through">₹{offer.originalPrice}</span>
                  </div>
                  <button className="mt-auto w-full py-2 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg text-sm transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            ))}

            {/* Duplicate set */}
            {bestOffers.map((offer) => (
              <div
                key={`duplicate-${offer.id}`}
                className="flex-shrink-0 w-[260px] sm:w-64 h-80 bg-white rounded-xl shadow-md transition-all duration-300 flex flex-col"
              >
                <div className="h-40 overflow-hidden rounded-t-xl">
                  <img
                    src={offer.image}
                    alt={offer.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = "/fallback-image.png";
                    }}
                  />
                </div>
                <div className="flex-1 p-4 flex flex-col">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-800 line-clamp-2">{offer.name}</h3>
                  <p className="mt-1 text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3">{offer.description}</p>
                  <div className="mt-2 flex items-center space-x-2">
                    <span className="text-lg font-bold text-[#2E9C3D]">₹{offer.discountedPrice}</span>
                    <span className="text-sm text-gray-500 line-through">₹{offer.originalPrice}</span>
                  </div>
                  <button className="mt-auto w-full py-2 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg text-sm transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Banner */}
      <div className="mt-6">
        <img
          src="/productsbanner.png"
          alt="Products Banner"
          className="w-full h-auto rounded-lg shadow-sm"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
      </div>

      {/* Styles */}
      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
          will-change: transform;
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
        .touch-pan-x {
          touch-action: pan-x;
        }
      `}</style>
    </section>
  );
};

export default BestOffers;