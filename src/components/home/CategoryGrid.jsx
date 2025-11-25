import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CATEGORIES = [
  { 
    id: 1, 
    name: 'Free Dining', 
    count: '6 deals', 
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop&auto=format',
    gradient: 'from-blue-500 to-blue-600'
  },
  { 
    id: 2, 
    name: 'Casual Dining', 
    count: '3 deals', 
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop&auto=format',
    gradient: 'from-green-500 to-green-600'
  },
  { 
    id: 3, 
    name: 'Pubs & Bars', 
    count: '2 deals', 
    image: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=400&h=300&fit=crop&auto=format',
    gradient: 'from-orange-500 to-orange-600'
  },
  { 
    id: 4, 
    name: 'Takeaway', 
    count: '1 deal', 
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop&auto=format',
    gradient: 'from-purple-500 to-purple-600'
  },
  { 
    id: 5, 
    name: 'Attractions', 
    count: '4 deals', 
    image: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=400&h=300&fit=crop&auto=format',
    gradient: 'from-red-500 to-red-600'
  },
  { 
    id: 6, 
    name: 'Beauty & Fitness', 
    count: '5 deals', 
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&h=300&fit=crop&auto=format',
    gradient: 'from-pink-500 to-pink-600'
  },
  { 
    id: 7, 
    name: 'Hotels', 
    count: '3 deals', 
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop&auto=format',
    gradient: 'from-indigo-500 to-indigo-600'
  },
  { 
    id: 8, 
    name: 'Delivery', 
    count: '8 deals', 
    image: 'https://images.unsplash.com/photo-1586511925558-a4c6376fe65f?w=400&h=300&fit=crop&auto=format',
    gradient: 'from-teal-500 to-teal-600'
  },
];

const CategoryGrid = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerViewMobile = 3;
  const itemsPerViewDesktop = 4;

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + itemsPerViewMobile >= CATEGORIES.length ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? CATEGORIES.length - itemsPerViewMobile : prev - 1
    );
  };

  const visibleCategoriesMobile = CATEGORIES.slice(currentIndex, currentIndex + itemsPerViewMobile);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Desktop View - Grid */}
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-4">
        {CATEGORIES.map(category => (
          <button
            key={category.id}
            className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all overflow-hidden group"
          >
            <div className="relative h-32">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-20 group-hover:opacity-30 transition-opacity`} />
              <div className="absolute top-3 right-3 bg-white bg-opacity-90 px-3 py-1 rounded-full font-bold text-sm">
                {category.count}
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-gray-900 text-lg text-left">{category.name}</h3>
            </div>
          </button>
        ))}
      </div>

      {/* Mobile View - Carousel */}
      <div className="md:hidden">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Categories</h2>
          <div className="flex gap-2">
            <button
              onClick={prevSlide}
              className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {visibleCategoriesMobile.map(category => (
            <button
              key={category.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all overflow-hidden group"
            >
              <div className="relative h-24">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-20 group-hover:opacity-30 transition-opacity`} />
                <div className="absolute top-2 right-2 bg-white bg-opacity-90 px-2 py-1 rounded-full font-bold text-xs">
                  {category.count}
                </div>
              </div>
              <div className="p-3">
                <h3 className="font-bold text-gray-900 text-sm text-left leading-tight">{category.name}</h3>
              </div>
            </button>
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-1 mt-4">
          {Array.from({ length: Math.ceil(CATEGORIES.length / itemsPerViewMobile) }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index * itemsPerViewMobile)}
              className={`w-2 h-2 rounded-full transition-all ${
                Math.floor(currentIndex / itemsPerViewMobile) === index ? 'bg-blue-500' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryGrid;