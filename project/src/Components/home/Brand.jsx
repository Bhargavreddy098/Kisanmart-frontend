import React from "react";

// Your 7 brand logos with names
const brands = [
  { logo: "/Brand1.png", name: "Tata Agri" },
  { logo: "/brand2.png", name: "IFFCO" },
  { logo: "/brand3.png", name: "Mahindra Agri" },
  { logo: "/brand4.png", name: "Nestlé Agri" },
  { logo: "/brand5.png", name: "Yara International" },
  { logo: "/brand6.png", name: "BASF Agri" },
  { logo: "/brand7.png", name: "Syngenta" },
];

const Brand = () => {
  return (
    <section className="py-8 px-4 bg-white">
      <h2 className="text-center text-lg md:text-xl font-semibold text-gray-700 mb-6">
        Trusted by Leading Agricultural Brands
      </h2>

      {/* Slider Container */}
      <div className="overflow-hidden relative">
        {/* Scrollable Track */}
        <div className="flex animate-scroll gap-12 md:gap-16">
          {/* First set of brands */}
          {brands.map((brand, index) => (
            <div key={`brand-${index}`} className="flex-shrink-0 w-28 md:w-36 text-center">
              <img
                src={brand.logo}
                alt={`${brand.name} logo`}
                className="h-16 md:h-20 mx-auto object-contain"
              />
              <p className="mt-2 text-xs md:text-sm font-medium">{brand.name}</p>
            </div>
          ))}

          {/* Second set (duplicate for seamless loop) */}
          {brands.map((brand, index) => (
            <div key={`brand-dup-${index}`} className="flex-shrink-0 w-28 md:w-36 text-center">
              <img
                src={brand.logo}
                alt={`${brand.name} logo`}
                className="h-12 md:h-20 mx-auto object-contain"
              />
              <p className="mt-2 text-xs md:text-sm text-gray-600 font-medium">{brand.name}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%); /* Move left by half (due to duplicate) */
          }
        }
        .animate-scroll {
          display: flex;
          width: max-content;
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default Brand;