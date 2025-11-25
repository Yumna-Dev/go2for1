import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import RestaurantCard from '../common/RestaurantCard';

const API_BASE_URL = 'https://api.go2for1.com/public/api';

const RestaurantCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const itemsPerViewMobile = 3;
  const itemsPerViewDesktop = 5;

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        setLoading(true);
        // Use the active restaurants endpoint for better results
        const response = await fetch(`${API_BASE_URL}/restaurants/status/active`);
        if (!response.ok) {
          throw new Error('Failed to fetch restaurants');
        }
        const data = await response.json();
        // API returns { restaurants: [...], count: N, message: "..." }
        setRestaurants(data.restaurants || []);
        setError(null);
      } catch (err) {
        console.error('Error fetching restaurants:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + itemsPerViewMobile >= restaurants.length ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? restaurants.length - itemsPerViewMobile : prev - 1
    );
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          Error loading restaurants: {error}
        </div>
      </div>
    );
  }

  if (!restaurants || restaurants.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center text-gray-500">
          No restaurants available
        </div>
      </div>
    );
  }

  const visibleRestaurantsMobile = restaurants.slice(currentIndex, currentIndex + itemsPerViewMobile);
  const totalSlidesMobile = Math.ceil(restaurants.length / itemsPerViewMobile);
  const currentSlideMobile = Math.floor(currentIndex / itemsPerViewMobile);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Desktop View - Grid */}
      <div className="hidden md:block">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Featured Restaurants</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentIndex(prev => prev === 0 ? restaurants.length - itemsPerViewDesktop : prev - 1)}
              className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentIndex(prev => prev + itemsPerViewDesktop >= restaurants.length ? 0 : prev + 1)}
              className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {restaurants.slice(currentIndex, currentIndex + itemsPerViewDesktop).map(restaurant => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </div>

      {/* Mobile View - 3 Grid */}
      <div className="md:hidden">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Featured Restaurants</h2>
          <div className="flex gap-2">
            <button
              onClick={prevSlide}
              className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors active:scale-95"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors active:scale-95"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {visibleRestaurantsMobile.map(restaurant => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-1.5 mt-4">
          {Array.from({ length: totalSlidesMobile }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index * itemsPerViewMobile)}
              className={`w-2 h-2 rounded-full transition-all ${
                currentSlideMobile === index ? 'bg-blue-500 w-6' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RestaurantCarousel;