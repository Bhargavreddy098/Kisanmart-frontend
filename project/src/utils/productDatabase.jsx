// utils/productDatabase.js

export const productDatabase = {
  // ===== FERTILIZERS =====
  "soilboost-cracked-wheat-formula": {
    id: 1,
    name: "SoilBoost Cracked Wheat Formula",
    category: "Organic Fertilizers",
    price: 49.99,
    originalPrice: 59.99,
    rating: 4.8,
    reviews: 142,
    image: "/dry-wheat-grain-overturned-bowl-marble.jpg",
    description: "Premium organic fertilizer made from cracked wheat formula that improves soil structure and nutrient availability.",
    inStock: true,
    isNew: true,
    usage: "Apply 2kg per acre during sowing. Mix well with soil.",
    benefits: [
      "Improves soil aeration",
      "Enhances microbial activity",
      "Increases water retention",
      "Rich in natural nitrogen"
    ],
    specifications: {
      Weight: "5 kg",
      Form: "Granular",
      ShelfLife: "3 years",
      Origin: "India"
    }
  },
  "saferoot-organic-fertilizer-cereal-blend": {
    id: 2,
    name: "SafeRoot Organic Fertilizer – Cereal Blend",
    category: "Organic Fertilizers",
    price: 34.99,
    rating: 4.5,
    reviews: 89,
    image: "https://cdn.pixabay.com/photo/2019/07/25/10/43/wheat-4361809_1280.jpg",
    description: "Cereal-based organic fertilizer that promotes strong root development and increases crop yield.",
    inStock: true,
    usage: "Use 1.5kg per acre at root zone during transplanting.",
    benefits: [
      "Promotes deep root growth",
      "Boosts seedling survival rate",
      "Organic and chemical-free"
    ],
    specifications: {
      Weight: "4 kg",
      Form: "Powder",
      ShelfLife: "2 years",
      Origin: "India"
    }
  },
  "grainguard-bio-fertilizer": {
    id: 3,
    name: "GrainGuard Bio-Fertilizer",
    category: "Organic Fertilizers",
    price: 29.99,
    rating: 4.2,
    reviews: 67,
    image: "https://cdn.pixabay.com/photo/2016/11/26/14/11/field-1859587_1280.jpg",
    description: "Bio-fertilizer enriched with beneficial microorganisms to enhance soil fertility and plant growth.",
    inStock: true,
    usage: "Mix 1kg per acre with seed or soil before planting.",
    benefits: [
      "Fixes atmospheric nitrogen",
      "Reduces dependency on chemical fertilizers",
      "Improves soil health"
    ],
    specifications: {
      Weight: "3 kg",
      Form: "Liquid",
      ShelfLife: "18 months",
      Origin: "India"
    }
  },

  // ===== PESTICIDES =====
  "insectokill-max": {
    id: 101,
    name: "InsectoKill Max",
    category: "Insecticides",
    price: 199.99,
    rating: 4.7,
    reviews: 210,
    image: "/istockphoto-1389666291-612x612.webp",
    description: "Powerful insecticide for rapid elimination of crop-damaging insects.",
    inStock: true,
    usage: "Mix 10ml per liter of water. Spray on affected crops.",
    benefits: [
      "Fast-acting formula",
      "Controls aphids, thrips, whiteflies",
      "Rainfast within 2 hours"
    ],
    specifications: {
      Volume: "500 ml",
      Form: "Liquid Concentrate",
      ShelfLife: "2 years",
      Origin: "India"
    }
  },
  "weedaway-pro": {
    id: 102,
    name: "WeedAway Pro",
    category: "Herbicides",
    price: 249.99,
    rating: 4.6,
    reviews: 178,
    image: "https://cdn.pixabay.com/photo/2017/01/17/12/27/agriculture-1987264_1280.jpg",
    description: "Selective herbicide for broadleaf weed control in cereal crops.",
    inStock: true,
    usage: "Apply 2L per acre before weed emergence.",
    benefits: [
      "Controls 50+ weed species",
      "Safe for wheat and rice",
      "No soil residue"
    ],
    specifications: {
      Volume: "1 L",
      Form: "Liquid",
      ShelfLife: "3 years",
      Origin: "India"
    }
  },
  "fungishield-max": {
    id: 103,
    name: "FungiShield Max",
    category: "Fungicides",
    price: 299.99,
    rating: 4.9,
    reviews: 302,
    image: "https://cdn.pixabay.com/photo/2020/06/27/18/57/plant-5347368_1280.jpg",
    description: "Advanced systemic fungicide for powdery mildew, rust, and blight.",
    inStock: true,
    usage: "Spray 5ml/L every 10-14 days during disease pressure.",
    benefits: [
      "Prevents fungal spore germination",
      "Improves plant immunity",
      "Compatible with most pesticides"
    ],
    specifications: {
      Volume: "250 ml",
      Form: "Emulsifiable Concentrate",
      ShelfLife: "2 years",
      Origin: "India"
    }
  },

  // ===== EQUIPMENT =====
  "fieldmax-combine-harvester": {
    id: 201,
    name: "FieldMax Combine Harvester",
    category: "Paddy (Rice)",
    price: 850000,
    rating: 4.5,
    reviews: 34,
    image: "https://cdn.pixabay.com/photo/2017/08/07/17/04/harvester-2606711_1280.jpg",
    description: "High-efficiency harvester for paddy fields with auto-grain cleaning.",
    inStock: true,
    usage: "Operate during dry harvest season. Requires trained operator.",
    benefits: [
      "Cuts, threshes, and cleans in one pass",
      "Fuel-efficient diesel engine",
      "Adjustable cutting height"
    ],
    specifications: {
      Power: "85 HP",
      Capacity: "5 tons/hour",
      Weight: "3200 kg",
      Warranty: "2 years"
    },
  },
  // ===== CROPS =====
  "basmati-rice-premium": {
    id: 301,
    name: "Basmati Rice Premium",
    category: "Cereals (Wheat, Rice, Maize)",
    price: 499,
    rating: 4.8,
    reviews: 512,
    image: "https://cdn.pixabay.com/photo/2017/08/07/17/04/harvester-2606711_1280.jpg",
    description: "Premium quality long-grain basmati rice with aromatic fragrance.",
    inStock: true,
    usage: "Ideal for biryani, pulao, and daily meals.",
    benefits: [
      "Aged for 12+ months",
      "Non-GMO, chemical-free",
      "High elongation ratio"
    ],
    specifications: {
      Weight: "5 kg",
      Type: "White Basmati",
      Origin: "Punjab, India",
      ShelfLife: "18 months"
    }
  },

  // ===== LIVESTOCK (empty for now, but can be extended) =====
  "goat-meat-premium": {
    id: 401,
    name: "Goat Meat Premium",
    category: "Goat Meat",
    price: 699,
    rating: 4.4,
    reviews: 89,
    image: "https://cdn.pixabay.com/photo/2017/09/07/08/42/goat-2724664_1280.jpg",
    description: "Fresh, hygienically processed goat meat from free-range farms.",
    inStock: false,
    usage: "Thaw before cooking. Best within 3 days of delivery.",
    benefits: [
      "High protein, low fat",
      "No added hormones",
      "Vacuum sealed for freshness"
    ],
    specifications: {
      Weight: "1 kg",
      Cut: "Bone-in pieces",
      Storage: "Frozen (-18°C)",
      Origin: "Rajasthan, India"
    }
  }
};

// Helper: Find product by slug
export const findProductBySlug = (slug) => {
  return productDatabase[slug] || null;
};