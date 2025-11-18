import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Category = () => {
  const [categories, setCategories] = useState([]);

  const getCategories = async () => {
    try {
      let response = await fetch("http://localhost:4000/getAllCategories");
      let data = await response.json();
      console.log("Categories from backend:", data);
      setCategories(data);
    } catch (error) {
      console.log("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  return (
    <div className="w-full overflow-x-hidden bg-white">
      <div>
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Shop by Category
        </h2>

        <div className="flex overflow-x-auto hide-scrollbar gap-15 pb-4 pt-5 pl-8">
          {categories.map((category) => (
            <Link
              key={category._id}
              to={`/shopbycategory/${category._id}`}
              className="flex-shrink-0 flex flex-col items-center justify-center w-52 h-52 rounded-full bg-amber-100 border-4 border-amber-300 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 cursor-pointer"
            >
              <div className="text-amber-800 mb-2">
                {category.Image?.data ? (
                  <img
                    src={
                      category.Image.data.startsWith("http")
                        ? category.Image.data  // direct URL
                        : `data:${category.Image.contentType};base64,${category.Image.data}` // Base64
                    }
                    alt={category.name}
                    className="h-54 w-50 object-cover rounded-full"
                  />
                ) : (
                  <div className="h-54 w-50 flex items-center justify-center bg-gray-200 rounded-full">
                    <span className="text-gray-500">No Image</span>
                  </div>
                )}

              </div>
              <div>
                <span className="font-semibold text-amber-800">{category.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style jsx>{`
        .hide-scrollbar {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none; /* Chrome, Safari and Opera */
        }
      `}</style>
    </div>
  );
};

export default Category;
