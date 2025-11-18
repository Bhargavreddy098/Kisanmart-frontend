import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const ShopByCategory = () => {
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const navigate = useNavigate();
  const { categoryId } = useParams();

  // Fetch Categories
  const getCategories = async () => {
    try {
      let response = await fetch("http://localhost:4000/getAllCategories");
      let data = await response.json();
      setCategories(data);
    } catch (error) {
      console.log("Error fetching categories:", error);
    }
  };

  // Fetch Subcategories
  const getAllSubCategories = async () => {
    try {
      let response = await fetch("http://localhost:4000/getAllSubCategories");
      let data = await response.json();
      setSubcategories(data);
    } catch (error) {
      console.log("Error fetching subcategories", error);
    }
  };

  // Fetch Products
  const getAllProducts = async () => {
    try {
      let response = await fetch("http://localhost:4000/getAllProducts");
      let data = await response.json();
      setProducts(data);
    } catch (error) {
      console.log("Error fetching products", error);
    }
  };

  useEffect(() => {
    getCategories();
    getAllSubCategories();
    getAllProducts();
  }, []);

  // Filter products by selected subcategory
  const filteredProducts = selectedSubCategory
    ? products.filter((p) => {
        const subId =
          p.subcategory?._id ||
          p.subCategory?._id ||
          p.subcategory ||
          p.subCategory ||
          p.subcategoryId;
        return subId?.toString() === selectedSubCategory?.toString();
      })
    : [];

  // Filter subcategories by selected categoryId from params
  const filteredSubcategories = categoryId
    ? subcategories.filter((sub) => {
        return (
          sub.Category === categoryId ||
          sub.category === categoryId ||
          sub.categoryId === categoryId ||
          (sub.Category && sub.Category._id === categoryId) ||
          (sub.category && sub.category._id === categoryId)
        );
      })
    : [];

  // Get selected category name
  const getSelectedCategoryName = () => {
    if (!categoryId) return "";
    const category = categories.find((cat) => cat._id === categoryId);
    return category ? category.name : "";
  };

  // Handle Add to Cart
  const handleAddToCart = (product) => {
    console.log("Added to cart:", product);
    // Here you would typically add the product to your cart state or context
    // For example: addToCart(product);
  };

  return (
    <div className="min-h-screen bg-white p-4 sm:p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-lg overflow-hidden">
        {/* Categories */}
        <div className="p-4 sm:p-6 overflow-x-auto">
          <div className="flex gap-3 sm:gap-4 pb-2">
            {categories.map((category) => (
              <div
                key={category._id}
                className={`relative border-2 rounded-lg overflow-hidden cursor-pointer transition-all duration-200 flex-shrink-0 w-32 sm:w-48 ${
                  categoryId === category._id
                    ? "border-orange-500 shadow-md"
                    : "border-gray-200 hover:border-gray-300"
                }`}
                onClick={() => {
                  navigate(`/shopbycategory/${category._id}`);
                  setSelectedSubCategory(null);
                }}
              >
                <img
                  src={
                    category.Image?.data?.startsWith("http")
                      ? category.Image.data
                      : `data:${category.Image?.contentType};base64,${category.Image?.data}`
                  }
                  alt={category.name}
                  className="w-full h-28 sm:h-40 object-cover"
                />
                <div className="p-2 sm:p-3 bg-white text-center">
                  <p className="font-medium text-xs sm:text-sm text-orange-600">
                    {category.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Subcategories */}
        {categoryId && (
          <div className="p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 text-center">
              Shop by Sub Categories
            </h2>
            <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
              {filteredSubcategories.length > 0 ? (
                filteredSubcategories.map((sub) => (
                  <div
                    key={sub._id}
                    className="flex flex-col items-center cursor-pointer w-20 sm:w-auto"
                    onClick={() => setSelectedSubCategory(sub._id)}
                  >
                    <div className="relative">
                      <img
                        src={
                          sub.Image?.data?.startsWith("http")
                            ? sub.Image.data
                            : `data:${sub.Image?.contentType};base64,${sub.Image?.data}`
                        }
                        alt={sub.name}
                        className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-full border-2 border-gray-200"
                      />
                      {selectedSubCategory === sub._id && (
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-orange-500 rounded-full flex items-center justify-center">
                          ✅
                        </div>
                      )}
                    </div>
                    <p
                      className={`font-medium text-xs sm:text-sm mt-1 ${
                        selectedSubCategory === sub._id
                          ? "text-orange-600"
                          : "text-gray-700"
                      }`}
                    >
                      {sub.name}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-500 col-span-full">
                  No subcategories found for this category.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Products */}
        {selectedSubCategory && (
          <div className="p-4 sm:p-6 border-t border-gray-200">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">
              Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {filteredProducts.map((product) => (
                <div key={product._id} className="bg-white border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                  <div className="h-40 flex items-center justify-center">
                    <img
                      src={
                        product.Image?.data?.startsWith("http")
                          ? product.Image.data
                          : `data:${product.Image?.contentType};base64,${product.Image?.data}`
                      }
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="font-medium text-sm sm:text-base text-gray-800 mb-1">
                      {product.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 mb-2 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-green-600 text-sm">
                        ₹{product.Price}
                      </span>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="text-xs sm:text-sm bg-orange-500 hover:bg-orange-600 text-white px-2.5 sm:px-3 py-1 rounded transition-colors"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopByCategory;