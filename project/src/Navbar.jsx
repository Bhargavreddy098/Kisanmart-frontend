// components/Navbar.jsx
import React, { useState, useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";

// Import logo
import img from '/KEM.png';

// ===== REAL PRODUCT DATA =====

const pesticidesData = [
  {
    name: "Insecticides",
    products: ["InsectoKill Max"]
  },
  {
    name: "Herbicides",
    products: ["WeedAway Pro"]
  },
  {
    name: "Fungicides",
    products: ["FungiShield Max", "SporeBlock Ultra", "MycoGuard Pro", "CropCure FX"]
  },
  {
    name: "Rodenticides",
    products: ["RodentX Ultra", "RatGone Max", "NoNibbler Bait", "PestAway Rodent Shield"]
  },
  {
    name: "Miticides/Acaricides",
    products: ["MiteAway Ultra", "AcaroShield Pro", "RedMite Erase", "Biotin B"]
  }
];

const fertilizersData = [
  {
    name: "Organic Fertilizers (Cow manure, Compost)",
    products: ["SoilBoost Cracked Wheat Formula", "SafeRoot Organic Fertilizer – Cereal Blend", "GrainGuard Bio-Fertilizer"]
  },
  {
    name: "Phosphatic Fertilizers",
    products: ["Phosphatic Fertilizers"]
  },
  {
    name: "Nitrogenous Fertilizers",
    products: ["Nitrogenous Fertilizers"]
  },
  {
    name: "Potassic Fertilizers",
    products: ["Potassic Fertilizers"]
  },
  {
    name: "Micronutrient Fertilizers",
    products: [] // "No products" will show
  }
];

const cropsData = [
  {
    name: "Cereals (Wheat, Rice, Maize)",
    products: [
      "Basmati Rice Premium",
      "Sonamasuri Rice",
      "Wheat Flour (Aata)",
      "Brown Rice",
      "Broken Wheat (Dalia)",
      "Organic Maize"
    ]
  },
  {
    name: "Vegetables (Tomato, Carrot, Spinach)",
    products: []
  },
  {
    name: "Oilseeds (Mustard, Sunflower)",
    products: []
  },
  {
    name: "Spices (Chili, Clove)",
    products: []
  },
  {
    name: "Cash Crops (Sugarcane, Cotton)",
    products: []
  }
];

const livestockData = [
  {
    name: "Goat Meat",
    products: []
  },
  {
    name: "Poultry",
    products: []
  },
  {
    name: "Cow Milk",
    products: []
  },
  {
    name: "Buffalo Milk",
    products: []
  },
  {
    name: "Seafood",
    products: []
  }
];

const equipmentData = [
  {
    name: "Paddy (Rice)",
    products: ["RedMite Erase", "FieldMax Combine Harvester"]
  },
  {
    name: "Cotton Harvesting",
    products: []
  },
  {
    name: "Sugarcane",
    products: []
  },
  {
    name: "Jute",
    products: []
  },
  {
    name: "Groundnuts",
    products: []
  },
  {
    name: "Biotin C",
    products: []
  }
];

// ===== DROPDOWN COMPONENT =====
const Dropdown = ({ isOpen, items, cols = 2, parentRef, onClose }) => {
  const dropdownRef = useRef(null);

  // Close if click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        parentRef.current &&
        !parentRef.current.contains(event.target)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !items || items.length === 0) return null;

  return (
    <div
      ref={dropdownRef}
      className="absolute left-0 top-full mt-1 w-screen md:w-[600px] lg:w-[720px] bg-white shadow-2xl rounded-lg p-4 z-50 border border-gray-100 animate-dropdown max-h-[60vh] overflow-y-auto"
      style={{ left: 0 }}
    >
      <div className={`grid grid-cols-1 md:grid-cols-${cols} gap-2 text-sm`}>
        {items.map((category) => (
          <div key={category.name} className="space-y-2">
            <h4 className="font-bold text-gray-800 text-xs uppercase tracking-wide">
              {category.name}
            </h4>
            <ul className="space-y-0.5">
              {category.products.length > 0 ? (
                category.products.map((product) => (
                  <li key={product}>
                    <NavLink
                      to={`/category/${category.name.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '')}/${product.toLowerCase().replace(/\s+/g, '-')}`}
                      className={({ isActive }) =>
                        `block px-2.5 py-1.5 rounded text-s transition-colors ${
                          isActive
                            ? 'bg-green-50 text-green-700 font-medium'
                            : 'text-gray-700 hover:bg-green-50 hover:text-green-800'
                        }`
                      }
                      onClick={onClose}
                    >
                      {product}
                    </NavLink>
                  </li>
                ))
              ) : (
                <li className="text-gray-400 italic text-xs">No products</li>
              )}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

// ===== MAIN NAVBAR =====
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const location = useLocation();
  const dropdownRefs = useRef({});

  // Detect touch device
  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setOpenDropdown(null);
    setIsMenuOpen(false);
  }, [location]);

  // Hover delay helpers
  const hoverTimeout = useRef(null);

  const handleMouseEnter = (dropdownName) => {
    if (isTouchDevice) return;
    clearTimeout(hoverTimeout.current);
    hoverTimeout.current = setTimeout(() => {
      setOpenDropdown(dropdownName);
    }, 150);
  };

  const handleMouseLeave = () => {
    if (isTouchDevice) return;
    clearTimeout(hoverTimeout.current);
    hoverTimeout.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 100);
  };

  const toggleDropdown = (dropdownName) => {
    if (isTouchDevice) {
      setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
    }
  };

  const closeDropdown = () => setOpenDropdown(null);

  // Define nav links — NO PATH for dropdown-trigger items
  const navLinks = [
    { label: "Home", path: "/home" },
    { label: "Crops", hasDropdown: true, data: cropsData },
    { label: "Livestock", hasDropdown: true, data: livestockData },
    { label: "Equipment", hasDropdown: true, data: equipmentData },
    { label: "Pesticides", hasDropdown: true, data: pesticidesData },
    { label: "Fertilizers", hasDropdown: true, data: fertilizersData },
    { label: "Shop All", path: "/products" },
    { label: "About Us", path: "/About-us" },
    { label: "Franchise", path: "/Franchise" },
    { label: "Helping Center", path: "/Helpingcenter" },
    { label: "Knowledge Center", path: "/Knowledgecenter" },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50" role="banner">
      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4" role="navigation">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <img src={img} alt="KissanMart Logo" className="w-40 h-auto" />

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for Products, Fertilizers...."
                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1"
                aria-label="Search products"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </div>

          {/* Action Icons */}
          <div className="flex items-center space-x-4">
            <NavLink
              to="/account"
              className="hidden md:flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-green-600 transition-colors duration-200 group"
              aria-label="Account settings"
            >
              <User className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>Account</span>
            </NavLink>

            <NavLink
              to="/cart"
              className="relative p-2 text-gray-700 hover:text-green-600 transition-colors duration-200 group"
              aria-label="Shopping cart"
            >
              <ShoppingCart className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span className="absolute -top-1 -right-1 bg-[#fb6f04] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                3
              </span>
            </NavLink>

            <button
              className="md:hidden p-2 text-gray-700 hover:bg-gray-100 rounded"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden mt-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1"
              aria-label="Search products on mobile"
            />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>
        </div>

        {/* Navigation Menu */}
        <nav
          id="mobile-menu"
          className={`${
            isMenuOpen ? "block" : "hidden"
          } md:block mt-4 transition-all duration-300 ease-in-out`}
          aria-label="Main navigation"
        >
          <ul className="flex flex-col md:flex-row md:space-x-6 space-y-2 md:space-y-0 text-sm md:text-base font-medium whitespace-nowrap">
            {navLinks.map((link) => {
              const dropdownName = link.label.toLowerCase();
              const isActive = openDropdown === dropdownName;
              const ref = useRef(null);
              dropdownRefs.current[dropdownName] = ref;

              return (
                <li
                  key={link.label}
                  ref={ref}
                  className={`relative group ${
                    link.hasDropdown ? "hover:z-50 cursor-default" : ""
                  }`}
                  onMouseEnter={() => link.hasDropdown && handleMouseEnter(dropdownName)}
                  onMouseLeave={handleMouseLeave}
                  onClick={() => link.hasDropdown && toggleDropdown(dropdownName)}
                >
                  {link.hasDropdown ? (
                    <span className="block py-2.5 px-2 text-gray-700 hover:text-green-600 transition-colors duration-200">
                      {link.label}
                    </span>
                  ) : (
                    <NavLink
                      to={link.path}
                      className={({ isActive: isRouteActive }) =>
                        `block py-2.5 px-2 transition-colors duration-200 ${
                          isRouteActive
                            ? "text-green-700 font-semibold border-b-2 border-green-600"
                            : "text-gray-700 hover:text-green-600"
                        }`
                      }
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.label}
                    </NavLink>
                  )}

                  {link.hasDropdown && (
                    <Dropdown
                      isOpen={isActive}
                      items={link.data}
                      cols={2}
                      parentRef={ref}
                      onClose={closeDropdown}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Smooth Dropdown Animation */}
      <style jsx global>{`
        @keyframes dropdownSlide {
          from {
            opacity: 0;
            transform: translateY(-6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-dropdown {
          animation: dropdownSlide 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }

        /* Mobile Scroll Fix */
        @media (max-width: 768px) {
          .animate-dropdown {
            max-height: 60vh;
            width: calc(100vw - 2rem);
            left: 1rem;
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;