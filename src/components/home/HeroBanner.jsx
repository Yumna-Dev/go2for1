import React from 'react';

const HeroBanner = () => {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          {/* Left Content */}
          <div className="lg:w-1/2 text-center lg:text-left mb-8 lg:mb-0">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">
              Discover Amazing 
              <span className="text-orange-400"> 2FOR1 </span>
              Deals
            </h1>
            <p className="text-xl mb-6 opacity-90">
              Save big on your favorite restaurants with exclusive 2-for-1 offers
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Browse Restaurants
              </button>
              <button className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                How It Works
              </button>
            </div>
          </div>

          {/* Right Content - Stats */}
          <div className="lg:w-1/2 grid grid-cols-2 gap-6">
            <div className="bg-white bg-opacity-20 rounded-lg p-6 text-center backdrop-blur-sm">
              <div className="text-3xl font-bold mb-2">500+</div>
              <div className="text-sm opacity-90">Restaurants</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-6 text-center backdrop-blur-sm">
              <div className="text-3xl font-bold mb-2">50%</div>
              <div className="text-sm opacity-90">Average Savings</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-6 text-center backdrop-blur-sm">
              <div className="text-3xl font-bold mb-2">24/7</div>
              <div className="text-sm opacity-90">Deals Available</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-6 text-center backdrop-blur-sm">
              <div className="text-3xl font-bold mb-2">10K+</div>
              <div className="text-sm opacity-90">Happy Customers</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;