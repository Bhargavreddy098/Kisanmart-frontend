import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-8 pb-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {/* Logo Section */}
          <div className="flex flex-col items-center sm:items-start space-y-4">
            <div className="flex flex-col items-center sm:items-start">
              <img 
                src="/Dark Theme Logo.png" 
                alt="Kissan Emart Logo" 
                className="h-12 sm:h-16 w-auto mb-2"
              />
            </div>
            <div className="flex flex-col items-center sm:items-start">
              <img 
                src="/badge1.png" 
                alt="Kissan Emart" 
                className="h-12 sm:h-16 w-auto mb-2"
              />
              <p className="text-xs sm:text-sm text-gray-400 text-center sm:text-left">
                <span className="text-sm sm:text-md font-semibold">Original Products</span> guarantee for all products at Kissan Emart
              </p>
            </div>
          </div>
          
          {/* Categories Section */}
          <div className="mt-4 sm:mt-0">
            <h3 className="text-base sm:text-lg font-bold text-white mb-3 sm:mb-4">CATEGORIES</h3>
            <ul className="space-y-1 sm:space-y-2">
              <li><a href="#" className="hover:text-green-400 transition-colors text-sm sm:text-base">Crops</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors text-sm sm:text-base">Fertilizers</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors text-sm sm:text-base">Seeds</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors text-sm sm:text-base">Pesticides</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors text-sm sm:text-base">Farm Equipment</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors text-sm sm:text-base">Irrigation</a></li>
            </ul>
          </div>
          
          {/* Quick Links Section */}
          <div className="mt-4 sm:mt-0">
            <h3 className="text-base sm:text-lg font-bold text-white mb-3 sm:mb-4">QUICK LINKS</h3>
            <ul className="space-y-1 sm:space-y-2">
              <li><a href="#" className="hover:text-green-400 transition-colors text-sm sm:text-base">About Us</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors text-sm sm:text-base">Contact Us</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors text-sm sm:text-base">FAQs</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors text-sm sm:text-base">Return Policy</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors text-sm sm:text-base">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors text-sm sm:text-base">Privacy Policy</a></li>
            </ul>
          </div>
          
          {/* App Download Section */}
          <div className="mt-4 sm:mt-0">
            <h3 className="text-base sm:text-lg font-bold text-white mb-3 sm:mb-4">DOWNLOAD OUR APP</h3>
            <div className="space-y-3 sm:space-y-4">
              <p className="text-xs sm:text-sm">Get the Kissan Emart app for the best shopping experience</p>
              
              <div className="flex flex-col space-y-3">
                <a href="#" className="inline-block">
                  <img 
                    src="/Footer google play store.png" 
                    alt="Get it on Google Play" 
                    className="h-10 sm:h-12 w-auto"
                  />
                </a>
                
                <a href="#" className="inline-block">
                  <img 
                    src="/Footer App Store .png" 
                    alt="Download on the App Store" 
                    className="h-10 sm:h-12 w-auto"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Registered Store/Office Address Section */}
        <div className="mt-8 sm:mt-10 pt-4 sm:pt-6 border-t border-gray-800">
          <div className="text-start max-w-full sm:max-w-9xl lg:max-w-9xl mx-auto">
            <h3 className="text-base sm:text-lg font-bold text-white mb-3 sm:mb-4">Registered Store/Office Address</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin className="text-green-500 mr-2 mt-1 flex-shrink-0" size={16} />
                <div>
                  <p className="text-sm sm:text-base text-white">Kissan E-Mart C/o Kissan Agri Mall Pvt Ltd BMA towers, D.No.202, 2nd floor Opp. Reliance Smart Vanasthali puram, Hyderabad, TG – 500070</p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="text-green-500 mr-2 flex-shrink-0" size={16} />
                <div>
                  <a href="tel:7799962199" className="text-sm sm:text-base text-white font-medium hover:text-green-400 transition-colors">Dedicated Helpline (IST 10:00am to 6:00pm):7799962199</a>
                </div>
              </div>
              
              <div className="flex items-center">
                <Mail className="text-green-500 mr-2 flex-shrink-0" size={16} />
                <a href="mailto:support@kissanemart.com" className="text-sm sm:text-base text-white hover:text-green-400 transition-colors">support@kissanemart.com</a>
              </div>
              
              <div className="flex items-center">
                <Clock className="text-green-500 mr-2 flex-shrink-0" size={16} />
                <div>
                  <p className="text-sm sm:text-base font-medium">Business Hours</p>
                  <p className="text-sm sm:text-base text-white">Mon-Sat: 10:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Online Shopping Description */}
        <div className="mt-8 sm:mt-10 pt-4 sm:pt-6 border-t border-gray-800">
          <div className="text-start max-w-full sm:max-w-9xl lg:max-w-9xl mx-auto">
            <h3 className="text-base sm:text-lg-xl font-bold text-white mb-3">Online Shopping Made Easy At Kissan Emart</h3>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
              Welcome to Kissan eMart your one-stop destination for trusted and affordable agricultural and daily essentials.
              We offer a wide range of fertilizers, seeds, tools, and household products, 
              carefully selected to support the needs of farmers and rural families across India.
              At Kissan eMart, we blend tradition with modern convenience, ensuring quality products that help you grow more and live better.
              Our mission is to empower every kissan with easy access to reliable farming inputs and everyday goods, all delivered with care.
              Shop with ease and confidence, and make Kissan eMart a part of your everyday journey.
            </p>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-800 text-center text-gray-500 text-xs sm:text-sm">
          <p>&copy; {new Date().getFullYear()} Kissan Emart. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;