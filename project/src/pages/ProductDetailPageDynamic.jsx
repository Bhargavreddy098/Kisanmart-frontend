// pages/ProductDetailPageDynamic.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaStar,
  FaShoppingCart,
  FaRegHeart,
  FaHeart,
  FaRupeeSign
} from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { findProductBySlug } from '../utils/productDatabase';
import TrendingProducts from '../Components/ShowAll/TrendingProducts ';
import FarmerEcommers from '../Components/ShowAll/FarmerEcommers ';

const ProductDetailPageDynamic = () => {
  const { productSlug } = useParams(); 
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    setLoading(true);
    const foundProduct = findProductBySlug(productSlug);
    if (foundProduct) {
      setProduct(foundProduct);
      setIsFavorite(JSON.parse(localStorage.getItem(`favorite_${foundProduct.id}`)) || false);
    } else {
      setError("Product not found.");
    }
    setLoading(false);
  }, [productSlug]);

  const toggleFavorite = () => {
    if (!product) return;
    const newFavoriteState = !isFavorite;
    setIsFavorite(newFavoriteState);
    localStorage.setItem(`favorite_${product.id}`, JSON.stringify(newFavoriteState));
    toast.success(newFavoriteState ? "Added to favorites!" : "Removed from favorites");
  };

  const addToCart = () => {
    if (!product || !product.inStock) {
      toast.error("This product is out of stock.");
      return;
    }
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

  return (
    <div className="min-h-screen bg-white py-4">
      <div className="container mx-auto px-2">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl overflow-hidden"
        >
          <button
            onClick={() => navigate(-1)}
            className="text-[#04ad2c] mb-4 block"
          >
            ← Back to Products
          </button>

          <div className="md:flex">
            {/* Image */}
            <div className="md:w-1/2">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-50 md:h-full object-cover"
                onError={(e) => {
                  e.target.src = "/1756876136980-sonamasuri2-500x500.webp";
                }}
              />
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

              <p className="text-gray-600 mb-4"><strong>Category:</strong> {product.category}</p>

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
                  <FaRupeeSign className="inline mr-1" />
                  {product.price.toLocaleString('en-IN')}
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
              <div className="flex gap-4 flex-wrap">
                <button
                  onClick={addToCart}
                  disabled={!product.inStock}
                  className={`flex items-center px-6 py-3 rounded-lg font-medium text-white transition-colors ${
                    product.inStock
                      ? 'bg-[#04ad2c] hover:bg-[#038a24]'
                      : 'bg-gray-400 cursor-not-allowed'
                  }`}
                >
                  <FaShoppingCart className="mr-2" />
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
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

export default ProductDetailPageDynamic;