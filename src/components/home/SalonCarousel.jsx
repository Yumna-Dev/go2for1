import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SalonCard from '../common/SalonCard';
import { SALONS } from '../../data/mockData';

const SalonCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerViewMobile = 2;
  const itemsPerViewDesktop = 5;

  // Make sure SALONS data exists and has items
  if (!SALONS || SALONS.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Salons</h2>
        <p className="text-gray-600">No salons available at the moment.</p>
      </div>
    );
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + itemsPerViewMobile >= SALONS.length ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? SALONS.length - itemsPerViewMobile : prev - 1
    );
  };

  const visibleSalonsMobile = SALONS.slice(currentIndex, currentIndex + itemsPerViewMobile);
  const totalSlidesMobile = Math.ceil(SALONS.length / itemsPerViewMobile);
  const currentSlideMobile = Math.floor(currentIndex / itemsPerViewMobile);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Desktop View - Grid */}
      <div className="hidden md:block">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Featured Salons</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentIndex(prev => prev === 0 ? SALONS.length - itemsPerViewDesktop : prev - 1)}
              className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentIndex(prev => prev + itemsPerViewDesktop >= SALONS.length ? 0 : prev + 1)}
              className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {SALONS.slice(currentIndex, currentIndex + itemsPerViewDesktop).map(salon => (
            <SalonCard key={salon.id} salon={salon} />
          ))}
        </div>
      </div>

      {/* Mobile View - 3 Grid */}
      <div className="md:hidden">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Featured Salons</h2>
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

        <div className="grid grid-cols-2 gap-3">
          {visibleSalonsMobile.map(salon => (
            <SalonCard key={salon.id} salon={salon} />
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

export default SalonCarousel;