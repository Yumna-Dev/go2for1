import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import DealCard from '../common/DealCard';

const API_BASE_URL = 'https://api.go2for1.com/public/api';

const FeaturedDealsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const itemsPerViewMobile = 3;
  const itemsPerViewDesktop = 5;

  useEffect(() => {
    const fetchFeaturedDeals = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_BASE_URL}/deals/featured/all`);
        if (!response.ok) {
          throw new Error('Failed to fetch featured deals');
        }
        const data = await response.json();
        
        // API returns { deals: [...] } for featured endpoint
        setDeals(data.deals || []);
        setError(null);
      } catch (err) {
        console.error('Error fetching featured deals:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedDeals();
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + itemsPerViewMobile >= deals.length ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? deals.length - itemsPerViewMobile : prev - 1
    );
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          Error loading featured deals: {error}
        </div>
      </div>
    );
  }

  if (!deals || deals.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center text-gray-500">
          No featured deals available
        </div>
      </div>
    );
  }

  const visibleDealsMobile = deals.slice(currentIndex, currentIndex + itemsPerViewMobile);
  const totalSlidesMobile = Math.ceil(deals.length / itemsPerViewMobile);
  const currentSlideMobile = Math.floor(currentIndex / itemsPerViewMobile);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Desktop View - Grid */}
      <div className="hidden md:block">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold text-gray-900">Featured Deals</h2>
            <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-1 rounded">
              ⭐ Special
            </span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentIndex(prev => prev === 0 ? deals.length - itemsPerViewDesktop : prev - 1)}
              className="p-2 bg-yellow-100 hover:bg-yellow-200 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-yellow-700" />
            </button>
            <button
              onClick={() => setCurrentIndex(prev => prev + itemsPerViewDesktop >= deals.length ? 0 : prev + 1)}
              className="p-2 bg-yellow-100 hover:bg-yellow-200 rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-yellow-700" />
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {deals.slice(currentIndex, currentIndex + itemsPerViewDesktop).map(deal => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>
      </div>

      {/* Mobile View - 3 Grid */}
      <div className="md:hidden">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-gray-900">Featured Deals</h2>
            <span className="text-yellow-500">⭐</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={prevSlide}
              className="p-2 bg-yellow-100 hover:bg-yellow-200 rounded-lg transition-colors active:scale-95"
            >
              <ChevronLeft className="w-4 h-4 text-yellow-700" />
            </button>
            <button
              onClick={nextSlide}
              className="p-2 bg-yellow-100 hover:bg-yellow-200 rounded-lg transition-colors active:scale-95"
            >
              <ChevronRight className="w-4 h-4 text-yellow-700" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {visibleDealsMobile.map(deal => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-1.5 mt-4">
          {Array.from({ length: totalSlidesMobile }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index * itemsPerViewMobile)}
              className={`w-2 h-2 rounded-full transition-all ${
                currentSlideMobile === index ? 'bg-yellow-500 w-6' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedDealsCarousel;