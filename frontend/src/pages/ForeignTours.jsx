import { useState } from 'react';
import PackageCard from '../components/PackageCard';

const ForeignTours = () => {
  const [selectedRegion, setSelectedRegion] = useState('all');

  const foreignDestinations = [
    {
      _id: 'dubai',
      name: 'Dubai',
      image: 'https://images.unsplash.com/photo-1512453475868-c0b6b3ed0efd?w=400&h=300&fit=crop',
      price: 45000,
      location: 'UAE',
      duration: 5,
      description: 'Luxury shopping and desert adventure',
      originalPrice: 55000,
      discount: 18,
    },
    {
      _id: 'bali',
      name: 'Bali',
      image: 'https://images.unsplash.com/photo-1597422244686-7e5aa5ce2b76?w=400&h=300&fit=crop',
      price: 35000,
      location: 'Indonesia',
      duration: 4,
      description: 'Tropical beaches and ancient temples',
    },
    {
      _id: 'thailand',
      name: 'Thailand',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      price: 40000,
      location: 'Thailand',
      duration: 5,
      description: 'Thai cuisine and elephant sanctuaries',
    },
    {
      _id: 'europe',
      name: 'Europe Tour',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop',
      price: 80000,
      location: 'Europe',
      duration: 10,
      description: 'Explore Paris, Rome, and London',
      rating: 4.8,
    },
    {
      _id: 'maldives',
      name: 'Maldives',
      image: 'https://images.unsplash.com/photo-1539367599432-450bc33d7547?w=400&h=300&fit=crop',
      price: 55000,
      location: 'Maldives',
      duration: 5,
      description: 'Pristine beaches and water sports',
    },
    {
      _id: 'singapore',
      name: 'Singapore',
      image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&h=300&fit=crop',
      price: 38000,
      location: 'Singapore',
      duration: 3,
      description: 'Modern city and incredible food scene',
    },
    {
      _id: 'japan',
      name: 'Japan',
      image: 'https://images.unsplash.com/photo-1522383150241-6c328ee9c870?w=400&h=300&fit=crop',
      price: 75000,
      location: 'Japan',
      duration: 8,
      description: 'Cherry blossoms and ancient temples',
    },
    {
      _id: 'switzerland',
      name: 'Switzerland',
      image: 'https://images.unsplash.com/photo-1522093537855-fc65a479c5e1?w=400&h=300&fit=crop',
      price: 85000,
      location: 'Switzerland',
      duration: 7,
      description: 'Alps mountains and scenic railways',
    },
  ];

  const regions = [
    { id: 'all', label: 'All Regions' },
    { id: 'asia', label: 'Asia' },
    { id: 'middle-east', label: 'Middle East' },
    { id: 'europe', label: 'Europe' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            International Tours
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Explore the world with our curated foreign tour packages
          </p>

          {/* Region Filter */}
          <div className="flex gap-3 flex-wrap justify-center">
            {regions.map((region) => (
              <button
                key={region.id}
                onClick={() => setSelectedRegion(region.id)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedRegion === region.id
                    ? 'bg-primary text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 hover:border-primary'
                }`}
              >
                {region.label}
              </button>
            ))}
          </div>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {foreignDestinations.map((pkg) => (
            <PackageCard key={pkg._id} pkg={pkg} />
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-16 bg-gradient-to-r from-primary to-accent text-white rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Planning Your International Trip?</h2>
          <p className="mb-6 text-gray-100">
            Our travel experts are ready to help you create the perfect itinerary
          </p>
          <button className="px-8 py-3 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition-colors">
            Contact Our Experts
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForeignTours;
