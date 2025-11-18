import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Small Kissan Mart image at top center */}
        <div className="flex justify-center mb-8">
          <div className="w-32 h-16"> {/* Adjusted container size */}
            <img 
              src="/KEM.png" 
              alt="Kissan E Mart Logo" 
              className="w-full h-full object-contain"
            />
          </div>
        </div>
        
        {/* Second image centered below the title */}
        <div className="flex justify-center mb-12">
          <div className="w-full max-w-3xl"> {/* Added max-width for better control */}
            <img 
              src="/rectangle-jTLlwhNi.png" 
              alt="Agricultural Tools" 
              className="w-full h-64 md:h-80 object-cover"
            />
          </div>
        </div>
        
        {/* Matter at bottom with proper text alignment */}
        <div className="max-w-3xl mx-auto"> {/* Centered container with max-width */}
          <p className="text-gray-700 mb-6 text-md leading-relaxed text-justify">
            Kissan E Mart started its journey in 2022 with the opening of its first Kissan E store in Hyderabad.
            Kissan e mart is one of the leading Agri retail chain, synonymous with Quality, Trust and Farm advises.
            With the three core promises, Kissan e mart is a One-stop store to cater seed to post harvest solutions to farmers in India. 
            Our network of retail chain in India (AP & TG states) provides well-known international brands, popular local products, 
            advisory services on soil health, cropping practices, Nutrition & Pest management for improving the crop's yield as well as prosperity of farmers. 
            Thus, Kissan e mart is being considered as the most preferred choice to farmers in Agri value chain in India.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;