import React, { useState } from 'react';
import Header from './components/layout/Header';
import BottomNav from './components/layout/BottomNav';
import Footer from './components/layout/Footer';
import SearchModal from './components/layout/SearchModal';
import HeroCarousel from './components/home/HeroCarousel';
import CategoryGrid from './components/home/CategoryGrid';
import RestaurantCarousel from './components/home/RestaurantCarousel';
import DealsCarousel from './components/home/DealsCarousel';    
import SalonCarousel from './components/home/SalonCarousel';
import FeaturedDealsCarousel from './components/home/FeaturedDealsCarousel';
import { Truck, MapPin, ShoppingCart, User } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 pb-20 lg:pb-0">
      <Header
        onSearchClick={() => setSearchOpen(true)}
      />

      {activeTab === 'home' && (
        <>
          <HeroCarousel />
          <CategoryGrid />
          <RestaurantCarousel />
          <FeaturedDealsCarousel />
          <DealsCarousel />
          <SalonCarousel />
        </>
      )}

      {activeTab === 'delivery' && (
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <Truck className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Delivery Options</h2>
          <p className="text-gray-600">Browse delivery deals from your favorite restaurants</p>
        </div>
      )}

      {activeTab === 'outlets' && (
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">All Outlets</h2>
          <p className="text-gray-600">Find deals near you</p>
        </div>
      )}

      {activeTab === 'buy' && (
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Shopping Cart</h2>
          <p className="text-gray-600">Your cart is empty</p>
        </div>
      )}

      {activeTab === 'account' && (
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center mx-auto mb-4">
            <User className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">My Account</h2>
          <p className="text-gray-600">Sign in to save your favorite deals</p>
          <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Sign In
          </button>
        </div>
      )}

      {/* Footer - Hidden on mobile, shown on desktop */}
      <Footer />

      {/* Bottom Navigation - Hidden on desktop, shown on mobile */}
      <div className="lg:hidden">
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

export default App;