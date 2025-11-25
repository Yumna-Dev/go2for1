import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HERO_OFFERS = [
  {
    id: 1,
    title: 'Super Deals For You',
    subtitle: 'Buy Bulk & Pay Less',
    buttonText: 'View Deals',
    color: 'bg-gradient-to-br from-blue-600 to-purple-700'
  },
  {
    id: 2,
    title: 'Exclusive Restaurant Offers',
    subtitle: 'Save Up To 70%',
    buttonText: 'Explore Now',
    color: 'bg-gradient-to-br from-green-600 to-teal-700'
  },
  {
    id: 3,
    title: 'Limited Time Discounts',
    subtitle: 'Don\'t Miss Out',
    buttonText: 'Shop Now',
    color: 'bg-gradient-to-br from-orange-600 to-red-600'
  }
];

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_OFFERS.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_OFFERS.length) % HERO_OFFERS.length);
  };

  const currentOffer = HERO_OFFERS[currentSlide];

  return (
    <div className="relative bg-gray-900 h-96 overflow-hidden">
      <div className={`absolute inset-0 ${currentOffer.color} transition-all duration-500`}>
        <div className="max-w-7xl mx-auto px-8 py-16 h-full flex items-center justify-center">
          <div className="text-white space-y-6 text-center">
            <h2 className="text-5xl font-bold">{currentOffer.title}</h2>
            <p className="text-2xl opacity-90">{currentOffer.subtitle}</p>
            <button className="px-8 py-4 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-lg">
              {currentOffer.buttonText}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-2 transition-all"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-2 transition-all"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
        {HERO_OFFERS.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? 'bg-white w-8' : 'bg-white bg-opacity-50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;