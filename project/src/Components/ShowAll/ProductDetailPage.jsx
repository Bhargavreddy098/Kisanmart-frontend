// pages/ProductDetailPage.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaStar,
  FaShoppingCart,
  FaRegHeart,
  FaHeart,
  FaTag,
  FaTractor,
  FaRupeeSign
} from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import TrendingProducts from './TrendingProducts ';
import FarmerEcommers from './FarmerEcommers ';
import Category from '../home/Category';

const ProductDetailPage = () => {
  const { id } = useParams(); // Get product ID from URL
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await fetch(`http://localhost:4000/getProductById/${id}`);
        
        if (!res.ok) {
          throw new Error('Product not found');
        }
        
        const data = await res.json();
        setProduct(data);
        
        // Check if product is in favorites
        const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        setIsFavorite(favorites.includes(id));
        
        setLoading(false);
      } catch (err) {
        setError(err.message || "Failed to load product");
        setLoading(false);
      }
    };
    
    fetchProduct();
  }, [id]);

  const toggleFavorite = () => {
    const newFavoriteState = !isFavorite;
    setIsFavorite(newFavoriteState);
    
    // Update favorites in localStorage
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (newFavoriteState) {
      favorites.push(id);
    } else {
      const index = favorites.indexOf(id);
      if (index > -1) {
        favorites.splice(index, 1);
      }
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
    
    toast.success(newFavoriteState ? "Added to favorites!" : "Removed from favorites");
  };

  const addToCart = () => {
    if (!product || product.quantity <= 0) {
      toast.error("This product is out of stock.");
      return;
    }
    
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find(item => item._id === product._id);
    
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    toast.success(`${product.name} added to cart!`);
  };

  // Calculate original price if discount is available
  const calculateOriginalPrice = () => {
    if (!product || !product.discount) return null;
    return (product.Price / (1 - product.discount / 100)).toFixed(2);
  };

  // Check if product is in stock
  const isInStock = () => {
    return product && product.quantity > 0;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-gray-600">Loading product...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center p-8 bg-white rounded-xl shadow-md max-w-md">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Not Found</h2>
          <p className="text-gray-600 mb-6">{error}</p>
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

  // Prepare specifications object
  const specifications = {
    "Size": `${product.size.value} ${product.size.unit}`,
    "Quantity": `${product.quantity} units`,
    "Discount": `${product.discount}%`,
  };

  return (
    <div className="min-h-screen bg-white py-8">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg overflow-hidden"
        >
          <button
            onClick={() => navigate(-1)}
            className="text-[#04ad2c] mb-4 flex items-center"
          >
            ← Back to Products
          </button>
          
          <div className="md:flex">
            {/* Image */}
            <div className="md:w-1/2">
              {product.Image && product.Image.data ? (
                <img
                  src={
                    product.Image.data.startsWith("http")
                      ? product.Image.data
                      : `data:${product.Image.contentType};base64,${product.Image.data}`
                  }
                  alt={product.name}
                  className="w-full h-80 md:h-full object-cover"
                  onError={(e) => {
                    e.target.src = "https://cdn.pixabay.com/photo/2017/01/17/12/27/agriculture-1987264_1280.jpg";
                  }}
                />
              ) : (
                <div className="w-full h-80 md:h-full bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">No Image Available</span>
                </div>
              )}
            </div>
            
            {/* Details */}
            <div className="md:w-1/2 p-8">
              <div className="flex justify-between items-start">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>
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
              
              <p className="text-gray-600 mb-4"><strong>Category:</strong> {product.subcategory?.name}</p>

              
              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-[#fb6f04]' : 'text-gray-300'}`}
                  />
                ))}
                {/* <span className="ml-2 text-gray-600">({product.reviews || 0} reviews)</span> */}
              </div>
              
              {/* Price */}
              <div className="mb-6">
                <span className="text-3xl font-bold text-[#04ad2c]">
                  ₹{product.Price.toFixed(2)}
                </span>
                {calculateOriginalPrice() && (
                  <span className="text-gray-500 line-through ml-2">
                    ₹{calculateOriginalPrice()}
                  </span>
                )}
                {product.discount && (
                  <span className="ml-2 bg-[#fb6f04] text-white text-xs px-2 py-1 rounded">
                    {product.discount}% OFF
                  </span>
                )}
              </div>
              
              <p className="text-gray-700 mb-6">{product.description}</p>
              
              {/* Stock Status */}
              <div className="mb-4">
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  isInStock() 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {isInStock() ? `In Stock (${product.quantity} available)` : 'Out of Stock'}
                </span>
              </div>
              
              {/* Specifications */}
              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-2">Specifications</h3>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                  {Object.entries(specifications).map(([key, value]) => (
                    <div key={key}><strong>{key}:</strong> {value}</div>
                  ))}
                </div>
              </div>
              
              {/* Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={addToCart}
                  disabled={!isInStock()}
                  className={`flex items-center px-6 py-3 rounded-lg font-medium text-white transition-colors ${
                    isInStock()
                      ? 'bg-[#04ad2c] hover:bg-[#038a24]'
                      : 'bg-gray-400 cursor-not-allowed'
                  }`}
                >
                  <FaShoppingCart className="mr-2" />
                  {isInStock() ? 'Add to Cart' : 'Out of Stock'}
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
        </motion.div>
        
        <FarmerEcommers />
        <TrendingProducts />
      </div>
      
      <ToastContainer position="bottom-right" />
    </div>
  );
};

export default ProductDetailPage;