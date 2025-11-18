import React from "react";
import {  Router, Routes, Route } from "react-router-dom";
import Home from "./Components/home/Home";
// Import Layout
import Layout from "./Layout"; // Adjust path if needed
import Products from "./Components/ShowAll/Products";
import ProductDetailPage from "./Components/ShowAll/ProductDetailPage";
import FarmersProductDetails from "./Components/ShowAll/FarmersProductDetails";
import FarmerEcommers from "./Components/ShowAll/FarmerEcommers ";
import ShopByCategory from "./Components/ShopByCategory";
import About from "./Components/About/About";
import Franchise from "./Components/Franchise";
import HelpCenter from "./Components/HelpCenter";
import KnowledgeCenter from "./Components/KnowledgeCenter";
import ProductDetailPageDynamic from "./pages/ProductDetailPageDynamic";

// Example Page Components (you'll need to create these or replace with actual ones)
// const Home = () => <div className="text-center"><h1 className="text-2xl font-bold">Welcome to the Home Page</h1></div>;
const Crops = () => <div className="text-center"><h1 className="text-2xl font-bold">Crops Section</h1></div>;
const Livestock = () => <div className="text-center"><h1 className="text-2xl font-bold">Livestock Section</h1></div>;
const Equipment = () => <div className="text-center"><h1 className="text-2xl font-bold">Equipment Section</h1></div>;
const Pesticides = () => <div className="text-center"><h1 className="text-2xl font-bold">Pesticides Section</h1></div>;
const Fertilizers = () => <div className="text-center"><h1 className="text-2xl font-bold">Fertilizers Section</h1></div>;
// const ShopAll = () => <div className="text-center"><h1 className="text-2xl font-bold">Shop All Products</h1></div>;

// Main App Component
const App = () => {
  return (
      <Layout>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/crops" element={<Crops />} />
          <Route path="/livestock" element={<Livestock />} />
          <Route path="/equipment" element={<Equipment />} />
          <Route path="/pesticides" element={<Pesticides />} />
          <Route path="/fertilizers" element={<Fertilizers />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/farmerproducts" element={<FarmerEcommers />} />
           <Route path="/farmerproducts/:id" element={<FarmersProductDetails />} />
          {/* Redirect / to /home */}
          <Route path="/" element={<Home />} />
           <Route path="/About-us" element={<About/>} />
           <Route path="/Franchise" element={<Franchise/>} />
            <Route path="/Helpingcenter" element={<HelpCenter/>} />
            <Route path="/Knowledgecenter" element={<KnowledgeCenter/>} />
          <Route path="/shopbycategory/:categoryId" element={<ShopByCategory/>} />
          <Route path="/category/:category/:productSlug" element={<ProductDetailPageDynamic />} />

        </Routes>
      </Layout>
  
  );
};

export default App;