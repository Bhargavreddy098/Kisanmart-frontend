// pages/ProductsPage.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FaRupeeSign,
  FaFilter,
  FaSortAmountDown,
  FaTag,
  FaSeedling,
  FaTractor,
  FaShoppingCart,
  FaStar,
  FaRegHeart,
  FaHeart
} from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

const ProductsPage = () => {
  // Sample product data - replace with your actual data source
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('recommended');
  const [favorites, setFavorites] = useState([]);  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Mock data for demonstration
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch(`http://localhost:4000/getAllProducts`)
        const mockProducts = await res.json()
        setProducts(mockProducts)
        setLoading(false);
      } catch (err) {
        setError("Failed to load products. Please try again later.");
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter and sort products whenever filters change
  useEffect(() => {
    let filtered = [...products];

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }


    // Filter by price
    filtered = filtered.filter(product =>
      product.Price >= priceRange[0] && product.Price <= priceRange[1]
    );

    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term)
      );
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.Price - b.Price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.Price - a.Price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        // In a real app, you'd have a date field to sort by
        filtered = [...filtered].reverse();
        break;
      default:
        // Recommended - could be based on popularity, etc.
        filtered.sort((a, b) => b.reviews - a.reviews);
    }

    setFilteredProducts(filtered);
  }, [products, selectedCategory, priceRange, searchTerm, sortBy]);

  const toggleFavorite = (productId) => {
    setFavorites(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const categories = ['All', 'Organic Fertilizers', 'Phosphatic Fertilizers', 'Nitrogenous Fertilizers', 'Potassic Fertilizers', 'Micronutrient Fertilizers'];

  // Calculate price range for filter
  const maxPrice = Math.max(...products.map(p => p.Price), 100);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8 bg-white rounded-xl shadow-md max-w-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Error</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-[#04ad2c] text-white px-6 py-2 rounded-lg hover:bg-[#038a24] transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section
        className="h-64 bg-gradient-to-r from-[#04ad2c] to-[#fb6f04] flex items-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1464226184884-fa280b87c399?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundBlendMode: "overlay"
        }}
      >
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Agricultural Products</h1>
          <p className="text-xl text-green-100 max-w-2xl">
            Premium fertilizers and agricultural solutions to help your crops thrive and maximize yield
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-12 relative z-10">
        <div className="bg-white rounded-xl shadow-xl overflow-hidden">
          {/* Filters and Sorting */}
          <div className="p-6 border-b">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1">
                <div className="relative max-w-xl">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#04ad2c]"
                  />
                  <FaTag className="absolute left-3 top-2.5 text-gray-400" />
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="relative">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="appearance-none pl-4 pr-8 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#04ad2c] bg-white"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  <FaFilter className="absolute right-2 top-2.5 text-gray-400 pointer-events-none" />
                </div>

                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none pl-4 pr-8 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#04ad2c] bg-white"
                  >
                    <option value="recommended">Recommended</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="newest">Newest Arrivals</option>
                  </select>
                  <FaSortAmountDown className="absolute right-2 top-2.5 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row">
            {/* Sidebar Filters */}
            <div className="w-full md:w-64 p-6 border-r border-gray-200">
              <h3 className="text-lg font-bold mb-4 flex items-center">
                <FaFilter className="mr-2 text-[#04a004]" />
                Filter By
              </h3>

              <div className="mb-6">
                <h4 className="font-semibold mb-2">Price Range</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm ">
                    <span>₹{priceRange[0]}</span>
                    <span>₹{priceRange[1]}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max={maxPrice}
                    value={priceRange[1]}
                    onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
                    className="w-full accent-[#fb6f04]"
                  />

                </div>
                <div className="flex justify-between mt-2">
                  <button
                    onClick={() => setPriceRange([0, maxPrice])}
                    className="text-sm text-[#04ad2c] hover:underline"
                  >
                    Reset
                  </button>
                  <span className="text-sm text-gray-600">Max: ₹{maxPrice}</span>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold mb-2">Availability</h4>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded text-[#04ad2c] focus:ring-[#04ad2c]"
                      checked={true}
                      readOnly
                    />
                    <span className="ml-2 text-gray-700">In Stock</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded text-[#04ad2c] focus:ring-[#04ad2c]"
                    />
                    <span className="ml-2 text-gray-700">Out of Stock</span>
                  </label>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold mb-2">Special Offers</h4>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded text-[#04ad2c] focus:ring-[#04ad2c]"
                    />
                    <span className="ml-2 text-gray-700">On Sale</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded text-[#04ad2c] focus:ring-[#04ad2c]"
                    />
                    <span className="ml-2 text-gray-700">New Arrivals</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="flex-1">
              {loading ? (
                <div className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm animate-pulse">
                      <div className="h-48 bg-gray-200"></div>
                      <div className="p-4">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                        <div className="h-6 bg-gray-200 rounded w-1/3"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="p-12 text-center">
                  <div className="text-gray-400 mb-4">
                    <FaSeedling className="text-4xl mx-auto mb-4" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">No products found</h3>
                  <p className="text-gray-600 mb-6">Try adjusting your filters or search term</p>
                  <button
                    onClick={() => {
                      setSelectedCategory('All');
                      setPriceRange([0, maxPrice]);
                      setSearchTerm('');
                    }}
                    className="bg-[#04ad2c] text-white px-6 py-2 rounded-lg hover:bg-[#038a24] transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <>
                  <div className="p-6 bg-gray-50 border-b">
                    <p className="text-gray-600">
                      Showing <span className="font-medium">{filteredProducts.length}</span> results
                      {selectedCategory !== 'All' && ` for "${selectedCategory}"`}
                    </p>
                  </div>

                  <div className="p-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {filteredProducts.map(product => (
                        <motion.div
                          key={product._id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                          className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                        >
                          <div className="relative">
                            {product.isNew && (
                              <span className="absolute top-2 left-2 bg-[#fb6f04] text-white text-xs px-2 py-1 rounded">
                                NEW
                              </span>
                            )}
                            {!product.inStock && (
                              <span className="absolute top-2 right-2 bg-gray-600 text-white text-xs px-2 py-1 rounded">
                                OUT OF STOCK
                              </span>
                            )}
                            <div className="flex justify-end p-2">
                              <button
                                onClick={() => toggleFavorite(product._id)}
                                className={`p-1 rounded-full ${favorites.includes(product._id) ? 'text-[#fb6f04]' : ' hover:text-[#fb6f04]'}`}
                                aria-label={favorites.includes(product._id) ? "Remove from favorites" : "Add to favorites"}
                              >
                                {favorites.includes(product._id) ? <FaHeart /> : <FaRegHeart />}
                              </button>
                            </div>
                            <NavLink to={`/product/${product._id}`}>
                              <img
                                src={
                                  product.Image.data.startsWith("http")
                                    ? product.Image.data  // direct URL
                                    : `data:${product.Image.contentType};base64,${product.Image.data}` // Base64
                                }
                                alt={product.name}
                                className="h-48 w-full object-cover"
                              />
                            </NavLink>
                          </div>

                          <div className="p-4">
                            <NavLink to={`/product/${product._id}`}>
                              <h3 className="font-semibold text-lg mb-1 line-clamp-2 hover:text-[#04ad2c] transition-colors">
                                {product.name}
                              </h3>
                            </NavLink>
                            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                              {product.description}
                            </p>

                            <div className="flex items-center mb-2">
                              {[...Array(5)].map((_, i) => (
                                <FaStar
                                  key={i}
                                  className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-[#fb6f04]' : 'text-gray-300'}`}
                                />
                              ))}
                              <span className="text-gray-600 text-sm ml-1">
                                ({product.reviews})
                              </span>
                            </div>

                            <div className="flex items-center justify-between">
                              <div>
                                <span className="font-bold text-lg text-[#04ad2c]">₹{product.Price.toFixed(2)}</span>
                                {product.originalPrice && (
                                  <span className="text-gray-500 line-through ml-1">₹{product.originalPrice.toFixed(2)}</span>
                                )}
                              </div>
                              <button
                                className="bg-[#24a440] text-white p-2 rounded-full hover:bg-[#24a440] transition-colors"
                                disabled={!product.inStock}
                              >
                                <FaShoppingCart />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Pagination */}
              {!loading && filteredProducts.length > 0 && (
                <div className="p-6 bg-gray-50 border-t">
                  <div className="flex justify-center">
                    <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                      <a href="#" className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                        Previous
                      </a>
                      <a href="#" className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                        1
                      </a>
                      <a href="#" className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                        2
                      </a>
                      <a href="#" className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                        3
                      </a>
                      <a href="#" className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                        Next
                      </a>
                    </nav>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;