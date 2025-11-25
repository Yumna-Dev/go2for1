import React from 'react';
import { Home, Truck, MapPin, ShoppingCart, User } from 'lucide-react';

const BottomNav = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'delivery', icon: Truck, label: 'Delivery' },
    { id: 'outlets', icon: MapPin, label: 'Outlets' },
    { id: 'buy', icon: ShoppingCart, label: 'Buy' },
    { id: 'account', icon: User, label: 'Account' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-around py-2">
          {navItems.map(item => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center py-2 px-3 min-w-[60px] ${
                  isActive ? 'text-blue-600' : 'text-gray-400'
                } hover:text-blue-600 transition-colors`}
              >
                <IconComponent className="w-6 h-6 mb-1" strokeWidth={isActive ? 2.5 : 2} />
                <span className={`text-xs ${isActive ? 'font-semibold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default BottomNav;