import React, { useState, useEffect } from "react";
import banner1 from '/banner1.png'
import banner2 from '/banner2.png'
import banner3 from '/banner3.png'
import banner4 from '/banner4.png'

const bannerImages = [banner1, banner2, banner3, banner4];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((currentSlide + 1) % bannerImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((currentSlide - 1 + bannerImages.length) % bannerImages.length);
  };

  return (
    <section
      className="relative  w-full h-64 sm:h-80 md:h-96 lg:h-[300px] overflow-hidden rounded-lg shadow-lg mt-2"
      aria-label="Hero image carousel"
    >
      {/* Slides */}
      <div
        className="flex transition-transform duration-700 ease-in-out h-full"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {bannerImages.map((src, index) => (
          <div
            key={index}
            className="w-full flex-shrink-0 relative"
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${bannerImages.length}`}
          >
            <img
              src={src}
              alt={`Farm supply promotion ${index + 1}`}
              className="w-full h-full object-center"
              loading="eager"
            />
          </div>
        ))}
      </div>
    
      {/* Slide Indicators (Dots) */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {bannerImages.map((_, idx) => (
          <button
            key={idx}
            className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full transition-all ${
              idx === currentSlide 
                ? "bg-black scale-125" 
                : "bg-black bg-opacity-50 hover:bg-opacity-75"
            }`}
            onClick={() => goToSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;