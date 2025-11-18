import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar at top */}
      <Navbar />

      {/* Dynamic content */}
      <main className="bg-white">{children}</main>

      {/* Footer at bottom */}
      <Footer />
    </div>
  );
};

export default Layout;
