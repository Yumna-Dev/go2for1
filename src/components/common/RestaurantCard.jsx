import React from 'react';
import { MapPin, Phone, Star, Tag } from 'lucide-react';

const RestaurantCard = ({ restaurant }) => {
  // Extract data based on actual API structure
  const {
    id,
    name,
    description,
    image,
    address,
    area,
    country,
    contact,
    tags,
    status,
    is_featured,
    latitude,
    longitude
  } = restaurant || {};

  // Get image URL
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

  // Parse tags
  const tagList = tags ? tags.split(',').slice(0, 2) : [];

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-all duration-300 cursor-pointer group">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.classList.add('bg-gradient-to-br', 'from-green-50', 'to-blue-50');
            }}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
            <span className="text-4xl">🍽️</span>
          </div>
        )}

        {/* Featured Badge */}
        {is_featured && (
          <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded-lg text-xs font-bold shadow-lg">
            ⭐ Featured
          </div>
        )}

        {/* Status Overlay */}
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
        {/* Name */}
        <h3 className="font-semibold text-sm text-gray-900 truncate mb-1">
          {name || 'Restaurant'}
        </h3>

        {/* Description */}
        {description && (
          <p className="text-xs text-gray-500 line-clamp-2 mb-2">
            {description}
          </p>
        )}

        {/* Area & Country */}
        {(area || country) && (
          <div className="flex items-center gap-1 text-xs text-gray-600 mb-2">
            <MapPin className="w-3 h-3" />
            <span className="truncate">
              {area}{area && country && ', '}{country}
            </span>
          </div>
        )}

        {/* Tags */}
        {tagList.length > 0 && (
          <div className="flex items-center gap-1 flex-wrap mb-2">
            {tagList.map((tag, index) => (
              <span 
                key={index}
                className="inline-flex items-center gap-1 bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs"
              >
                <Tag className="w-2.5 h-2.5" />
                {tag.trim()}
              </span>
            ))}
          </div>
        )}

        {/* Contact */}
        {contact && (
          <div className="flex items-center gap-1 text-xs text-gray-500 pt-2 border-t border-gray-100">
            <Phone className="w-3 h-3" />
            <span className="truncate">{contact}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default RestaurantCard;