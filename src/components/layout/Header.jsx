import React from 'react';
import { Search } from 'lucide-react';

const Header = ({ onSearchClick }) => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo on left side */}
        <div className="flex items-center">
          <h1 className="text-xl font-bold text-blue-600">go2for1</h1>
        </div>

        {/* Search and Sign Up on right side */}
        <div className="flex items-center gap-4">
          <button onClick={onSearchClick} className="p-2 hover:bg-gray-100 rounded-lg">
            <Search className="w-6 h-6 text-gray-700" />
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;