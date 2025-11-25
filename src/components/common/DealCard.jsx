import React from 'react';
import { Star, MapPin, Clock, Tag, Percent } from 'lucide-react';

const DealCard = ({ deal }) => {
  // Extract data based on actual API structure
  const {
    id,
    title,
    description,
    image,
    price,
    saving,
    qty,
    duration_days,
    valid_days,
    status,
    featured,
    term_cond,
    restaurant,
    deal_category,
    created_at,
    updated_at
  } = deal || {};

  const restaurantName = restaurant?.name;
  const categoryName = deal_category?.name;
  const restaurantArea = restaurant?.area;
  const restaurantAddress = restaurant?.address;

  // Format price
  const formatPrice = (price) => {
    if (!price) return '';
    return `AED ${parseFloat(price).toFixed(0)}`;
  };

  // Get image URL with multiple fallback options
  const getImageUrl = () => {
    if (image) {
      // If image is a full URL
      if (image.startsWith('http')) return image;
      // If image is a relative path, construct full URL
      return image.startsWith('/') ? `https://api.go2for1.com${image}` : `https://api.go2for1.com/${image}`;
    }
    return null;
  };

  const imageUrl = getImageUrl();
  const isActive = status === 'ACTIVE';

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-all duration-300 cursor-pointer group">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.classList.add('bg-gradient-to-br', 'from-orange-50', 'to-red-50');
            }}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center">
            <Tag className="w-12 h-12 text-orange-300" />
          </div>
        )}
        
        {/* Discount Badge */}
        {saving && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-bold shadow-lg">
            {saving}
          </div>
        )}

        {/* Featured Badge */}
        {featured === 1 && (
          <div className="absolute top-2 left-2 bg-yellow-500 text-white px-2 py-1 rounded-lg text-xs font-bold shadow-lg">
            ⭐ Featured
          </div>
        )}

        {/* Active Status */}
        {!isActive && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="bg-gray-800 text-white px-3 py-1 rounded-lg text-sm font-semibold">
              {status || 'Inactive'}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3">
        {/* Title */}
        <h3 className="font-semibold text-sm text-gray-900 truncate mb-1">
          {title || 'Deal'}
        </h3>

        {/* Restaurant Name */}
        {restaurantName && (
          <p className="text-xs text-gray-500 truncate mb-2">
            {restaurantName}
          </p>
        )}

        {/* Price & Saving */}
        <div className="flex items-center justify-between mb-2">
          {price && (
            <span className="text-sm font-bold text-green-600">
              {formatPrice(price)}
            </span>
          )}
          {saving && (
            <span className="text-xs font-semibold text-red-500 bg-red-50 px-2 py-0.5 rounded">
              {saving}
            </span>
          )}
        </div>

        {/* Category & Area */}
        <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
          {categoryName && (
            <span className="truncate">{categoryName}</span>
          )}
          {restaurantArea && (
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              <span className="truncate">{restaurantArea}</span>
            </div>
          )}
        </div>

        {/* Valid Days */}
        {valid_days && (
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Clock className="w-3 h-3" />
            <span className="truncate">{valid_days}</span>
          </div>
        )}

        {/* Duration */}
        {duration_days && (
          <div className="mt-2 pt-2 border-t border-gray-100">
            <span className="text-xs text-orange-600 font-medium">
              Valid for {duration_days} days
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default DealCard;