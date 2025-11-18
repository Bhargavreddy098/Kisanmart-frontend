// pages/FarmersProductDetails.jsx
import React, { useState, useEffect } from 'react'; // ✅ Added useEffect
import { useNavigate, useLocation } from 'react-router-dom';
import { FaStar, FaShoppingCart, FaRegHeart, FaHeart } from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Mock data matching FarmerEcommers products
const mockProductDetails = {
  1: {
    id: 1,
    name: "Sonammasuri Rice",
    category: "Food Grains",
    price: 499,
    rating: 4.8,
    reviews: 215,
    image: '/1756876136980-sonamasuri2-500x500.webp',
    description: "Premium quality rice with excellent texture and aroma, perfect for daily meals.",
    usage: "Wash and cook with 1:2 rice-to-water ratio for best results.",
    benefits: [
      "Rich in carbohydrates for energy",
      "Non-sticky texture after cooking",
      "Natural aroma without additives",
      "Ideal for biryani, pulao, and daily meals"
    ],
    specifications: {
      Weight: "5 kg",
      Type: "Premium White Rice",
      Milled: "Parboiled",
      ShelfLife: "12 months",
      Origin: "India"
    }
  },
  2: {
    id: 2,
    name: "Broken Wheat(Dalia)",
    category: "Food Grains",
    price: 249,
    rating: 4.6,
    reviews: 134,
    image: "/1756803104889-dalia-500x500.webp",
    description: "Nutritious broken wheat ideal for healthy breakfasts and porridge.",
    usage: "Soak for 30 mins, then boil with water/milk. Add jaggery or salt as needed.",
    benefits: [
      "High in dietary fiber",
      "Supports digestive health",
      "Gluten-free alternative base",
      "Great for weight management"
    ],
    specifications: {
      Weight: "1 kg",
      Form: "Cracked",
      ShelfLife: "18 months",
      Origin: "India"
    }
  },
  3: {
    id: 3,
    name: "Saferoot Organic Fertilizer",
    category: "Organic Fertilizers",
    price: 180,
    rating: 4.7,
    reviews: 167,
    image: "/1756790332992-organic-fertilizer-vermicompost-500x500.webp",
    description: "100% organic fertilizer that enriches soil and promotes healthy plant growth.",
    usage: "Apply 2kg per acre during planting or as top dressing.",
    benefits: [
      "Improves soil aeration and water retention",
      "Rich in natural nitrogen and microbes",
      "Chemical-free and eco-friendly",
      "Suitable for all crops"
    ],
    specifications: {
      Weight: "5 kg",
      Form: "Granular",
      Composition: "Vermicompost",
      ShelfLife: "2 years",
      Origin: "India"
    }
  },
  4: {
    id: 4,
    name: "GrainGaurd Bio-fertilizer",
    category: "Bio Fertilizers",
    price: 2999,
    rating: 4.5,
    reviews: 89,
    image: "/1756790572492-images (6).jfif",
    description: "Advanced bio-fertilizer formulation for improved crop yield and soil health.",
    usage: "Mix 1 liter per acre in irrigation water. Apply during early growth stage.",
    benefits: [
      "Enhances nutrient absorption",
      "Promotes root development",
      "Reduces dependency on chemical fertilizers",
      "Improves long-term soil fertility"
    ],
    specifications: {
      Weight: "5 L",
      Form: "Liquid",
      ActiveIngredients: "Nitrogen-fixing bacteria",
      ShelfLife: "12 months",
      Origin: "India"
    }
  },
  5: {
    id: 5,
    name: "phosphatic fertilizer",
    category: "Phosphatic Fertilizers",
    price: 320,
    rating: 4.4,
    reviews: 103,
    image: "/1756790826262-images (8).jfif",
    description: "High-quality phosphatic fertilizer to enhance root development and flowering.",
    usage: "Apply 3kg per acre during flowering or fruiting stage.",
    benefits: [
      "Boosts root strength and flowering",
      "Improves crop maturity rate",
      "High solubility for quick absorption",
      "Suitable for vegetables and fruits"
    ],
    specifications: {
      Weight: "5 kg",
      Form: "Granular",
      NutrientContent: "P₂O₅ 40%",
      ShelfLife: "3 years",
      Origin: "India"
    }
  },
  6: {
    id: 6,
    name: "FungiShield Max",
    category: "Fungicides",
    price: 899,
    rating: 4.3,
    reviews: 76,
    image: "/1756793394004-fungicides-500x500.webp",
    description: "Effective fungicide that protects crops from fungal diseases and infections.",
    usage: "Spray 2ml per liter of water. Apply at early signs of infection.",
    benefits: [
      "Controls powdery mildew, rust, and blight",
      "Systemic action for long protection",
      "Safe for most crops when used as directed",
      "Rainfast formula"
    ],
    specifications: {
      Volume: "500 ml",
      Type: "Systemic Fungicide",
      ActiveIngredient: "Tricyclazole 40%",
      ShelfLife: "2 years",
      Origin: "India"
    }
  },
  7: {
    id: 7,
    name: "MYcoGaurd Pro",
    category: "Insecticides",
    price: 550,
    rating: 4.2,
    reviews: 68,
    image: "/1756793823225-proxam-insecticides-500x500.webp",
    description: "Professional-grade insecticide for comprehensive pest control in agriculture.",
    usage: "Use 1.5ml per liter of water. Spray during early morning or late evening.",
    benefits: [
      "Controls aphids, mites, and leaf miners",
      "Fast knockdown effect",
      "Low residue and eco-safe",
      "Compatible with IPM programs"
    ],
    specifications: {
      Volume: "250 ml",
      Type: "Contact & Systemic Insecticide",
      ActiveIngredient: "Profenofos 50%",
      ShelfLife: "2 years",
      Origin: "India"
    }
  },
  8: {
    id: 8,
    name: "RatGone Max",
    category: "Rodent Control",
    price: 1800,
    rating: 4.1,
    reviews: 54,
    image: "/1756795669106-images (25).jfif",
    description: "Powerful rodent control solution to protect crops and stored grains.",
    usage: "Place bait stations near rodent activity areas. Reapply after rain.",
    benefits: [
      "Highly attractive bait formula",
      "Effective against rats and field mice",
      "Weather-resistant granules",
      "Protects stored grains and fields"
    ],
    specifications: {
      Weight: "2 kg",
      Form: "Toxic Bait Granules",
      ActiveIngredient: "Brodifacoum 0.005%",
      ShelfLife: "2 years",
      Origin: "India"
    }
  },
  9: {
    id: 9,
    name: "AcroShield Pro",
    category: "Pesticides",
    price: 220,
    rating: 4.3,
    reviews: 91,
    image: "/1756796886009-acetamiprid-20-sp-agriculture-pesticides.jpeg",
    description: "Advanced pesticide formulation for effective pest management in large farms.",
    usage: "Apply 1g per liter of water. Spray during early infestation.",
    benefits: [
      "Controls sucking pests like jassids and whiteflies",
      "Neonicotinoid-based with fast action",
      "Low toxicity to beneficial insects",
      "Rain-resistant formula"
    ],
    specifications: {
      Weight: "100 gm",
      Form: "Soluble Powder",
      ActiveIngredient: "Acetamiprid 20% SP",
      ShelfLife: "2 years",
      Origin: "India"
    }
  },
  10: {
    id: 10,
    name: "FieldMax Combine Harvister",
    category: "Agricultural Machinery",
    price: 1050000,
    rating: 4.9,
    reviews: 32,
    image: "/1756797416654-MULTI-CROP-HARVESTER.jpg",
    description: "Combine harvester for multiple crops with minimal grain loss.",
    usage: "Ideal for wheat, rice, barley, and soybean harvesting.",
    benefits: [
      "High-efficiency harvesting with 98% grain recovery",
      "Adjustable settings for different crops",
      "Fuel-efficient engine with low maintenance",
      "Reduces labor cost and harvesting time"
    ],
    specifications: {
      Type: "Self-Propelled Combine Harvester",
      Engine: "45 HP Diesel",
      Capacity: "5-6 acres per day",
      Warranty: "2 years",
      Origin: "India"
    }
  }
};

const FarmersProductDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const productId = location.pathname.split('/').pop();
  const id = parseInt(productId);
  const product = mockProductDetails[id];

  const [isFavorite, setIsFavorite] = useState(false);

  // ✅ Fixed: Added useEffect
  useEffect(() => {
    const fav = localStorage.getItem(`favorite_${id}`);
    if (fav) setIsFavorite(JSON.parse(fav));
  }, [id]);

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center p-8 bg-white rounded-xl shadow-md max-w-md">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Not Found</h2>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate(-1)}
            className="bg-[#04ad2c] text-white px-6 py-2 rounded-lg hover:bg-[#038a24]"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const toggleFavorite = () => {
    const newFavoriteState = !isFavorite;
    setIsFavorite(newFavoriteState);
    localStorage.setItem(`favorite_${id}`, JSON.stringify(newFavoriteState));
    toast.success(newFavoriteState ? "Added to favorites!" : "Removed from favorites");
  };

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="min-h-screen  py-8">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="text-[#04ad2c] hover:underline mb-6 flex items-center text-lg"
        >
          ← Back to Products
        </button>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="md:flex">
            {/* Image */}
            <div className="md:w-1/2">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-80 md:h-full object-contain p-6"
                onError={(e) => {
                  // ✅ Fixed: Removed trailing spaces
                  e.target.src = "https://cdn.pixabay.com/photo/2017/01/17/12/27/agriculture-1987264_1280.jpg";
                }}
              />
            </div>

            {/* Details */}
            <div className="md:w-1/2 p-8">
              <div className="flex justify-between items-start">
                <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
                <button
                  onClick={toggleFavorite}
                  className="p-2 rounded-full hover:bg-gray-100"
                  aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                >
                  {isFavorite ? (
                    <FaHeart className="text-[#fb6f04] w-6 h-6" />
                  ) : (
                    <FaRegHeart className="text-gray-500 w-6 h-6" />
                  )}
                </button>
              </div>

              <p className="text-gray-600 mb-2"><strong>Category:</strong> {product.category}</p>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-[#fb6f04]' : 'text-gray-300'}`}
                  />
                ))}
                <span className="ml-2 text-gray-600">({product.reviews} reviews)</span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <span className="text-3xl font-bold text-[#04ad2c]">
                  ₹{product.price.toLocaleString()}
                </span>
              </div>

              <p className="text-gray-700 mb-6">{product.description}</p>

              {/* Usage */}
              <div className="mb-4">
                <h3 className="font-semibold text-lg">Usage</h3>
                <p className="text-gray-600">{product.usage}</p>
              </div>

              {/* Benefits */}
              <div className="mb-4">
                <h3 className="font-semibold text-lg">Benefits</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  {product.benefits.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>

              {/* Specifications */}
              <div className="mb-6">
                <h3 className="font-semibold text-lg">Specifications</h3>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key}><strong>{key}:</strong> {value}</div>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={addToCart}
                  className="flex items-center justify-center px-6 py-3 bg-[#04ad2c] hover:bg-[#038a24] text-white font-medium rounded-lg transition-colors"
                >
                  <FaShoppingCart className="mr-2" /> Add to Cart
                </button>
                <button
                  onClick={toggleFavorite}
                  className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  {isFavorite ? 'Remove from Wishlist' : 'Add to Wishlist'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer position="bottom-right" />
    </div>
  );
};

export default FarmersProductDetails;