import { useState } from 'react';
import { Heart, MapPin, Calendar, Users, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { addToWishlist, removeFromWishlist } from '../services/api';
import { useAuth } from '../context/AuthContext';

const PackageCard = ({ pkg, onWishlistChange }) => {
  const [isWishlisted, setIsWishlisted] = useState(pkg.wishlisted || false);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const handleWishlist = async (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please login to add to wishlist');
      return;
    }

    setLoading(true);
    try {
      if (isWishlisted) {
        await removeFromWishlist(pkg._id);
      } else {
        await addToWishlist(pkg._id);
      }
      setIsWishlisted(!isWishlisted);
      if (onWishlistChange) onWishlistChange();
    } catch (error) {
      console.error('Error updating wishlist:', error);
      alert('Failed to update wishlist');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Link to={`/package/${pkg._id}`} className="group block h-full">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden h-full flex flex-col">
        {/* Image */}
        <div className="relative h-48 overflow-hidden bg-gray-200 dark:bg-gray-700">
          <img
            src={pkg.image || 'https://via.placeholder.com/300x200'}
            alt={pkg.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3">
            <button
              onClick={handleWishlist}
              disabled={loading}
              className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <Heart
                size={20}
                fill={isWishlisted ? '#FF6B35' : 'none'}
                stroke={isWishlisted ? '#FF6B35' : '#666'}
              />
            </button>
          </div>
          {pkg.discount && (
            <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
              -{pkg.discount}%
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 flex-grow flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary transition-colors">
              {pkg.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
              {pkg.description}
            </p>

            {/* Info */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                <MapPin size={16} /> {pkg.location}
              </div>
              <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                <Calendar size={16} /> {pkg.duration} days
              </div>
              {pkg.maxPeople && (
                <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                  <Users size={16} /> Up to {pkg.maxPeople}
                </div>
              )}
              {pkg.rating && (
                <div className="flex items-center gap-1 text-sm">
                  <Star size={16} fill="#FFC107" stroke="#FFC107" />
                  {pkg.rating} / 5
                </div>
              )}
            </div>
          </div>

          {/* Price and Button */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-2xl font-bold text-primary">₹{pkg.price?.toLocaleString('en-IN')}</span>
              {pkg.originalPrice && (
                <span className="text-sm text-gray-500 line-through">
                  ₹{pkg.originalPrice?.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
              View Details <ArrowRight size={16} />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

PackageCard.propTypes = {
  pkg: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.string,
    location: PropTypes.string.isRequired,
    duration: PropTypes.number.isRequired,
    maxPeople: PropTypes.number,
    rating: PropTypes.number,
    price: PropTypes.number.isRequired,
    originalPrice: PropTypes.number,
    discount: PropTypes.number,
    wishlisted: PropTypes.bool,
  }).isRequired,
  onWishlistChange: PropTypes.func,
};

export default PackageCard;
