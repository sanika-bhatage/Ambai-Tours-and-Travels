import { useState, useEffect } from 'react';
import { Filter, MapPin } from 'lucide-react';
import PackageCard from '../components/PackageCard';
import { getPackages } from '../services/api';

const Packages = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 100000]);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await getPackages();
        setPackages(response.data);
      } catch (error) {
        console.error('Error fetching packages:', error);
        // Mock data
        setPackages([
          {
            _id: '1',
            name: 'Goa Beach Package',
            image: 'https://images.unsplash.com/photo-1540180519016-1f0873b27a0c?w=400&h=300&fit=crop',
            price: 15000,
            location: 'Goa',
            duration: 3,
            description: 'Beautiful beaches and vibrant nightlife',
          },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchPackages();
  }, []);

  const filterOptions = [
    { id: 'all', label: 'All Packages' },
    { id: 'india', label: 'India' },
    { id: 'international', label: 'International' },
    { id: 'adventure', label: 'Adventure' },
    { id: 'beach', label: 'Beach' },
    { id: 'mountain', label: 'Mountain' },
  ];

  const filteredPackages = packages.filter(
    (pkg) => pkg.price >= priceRange[0] && pkg.price <= priceRange[1]
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            All Packages
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Browse and book from our curated collection of travel packages
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Filters */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-6">
                <Filter size={20} />
                <h3 className="text-lg font-bold">Filters</h3>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="font-bold mb-3">Category</h4>
                <div className="space-y-2">
                  {filterOptions.map((option) => (
                    <label key={option.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value={option.id}
                        checked={selectedFilter === option.id}
                        onChange={(e) => setSelectedFilter(e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <h4 className="font-bold mb-3">Price Range</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="0"
                      value={priceRange[0]}
                      onChange={(e) =>
                        setPriceRange([Math.min(+e.target.value, priceRange[1]), priceRange[1]])
                      }
                      className="w-16 px-2 py-1 border rounded text-sm dark:bg-gray-700 dark:border-gray-600"
                    />
                    <span>-</span>
                    <input
                      type="number"
                      max="100000"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], Math.max(+e.target.value, priceRange[0])])
                      }
                      className="w-16 px-2 py-1 border rounded text-sm dark:bg-gray-700 dark:border-gray-600"
                    />
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
                    className="w-full"
                  />
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    ₹{priceRange[0].toLocaleString('en-IN')} - ₹{priceRange[1].toLocaleString('en-IN')}
                  </p>
                </div>
              </div>

              {/* Clear Filters */}
              <button
                onClick={() => {
                  setSelectedFilter('all');
                  setPriceRange([0, 100000]);
                }}
                className="w-full px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors text-sm font-medium"
              >
                Clear Filters
              </button>
            </div>
          </div>

          {/* Main Content - Packages Grid */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="text-center py-12">
                <p className="text-gray-600 dark:text-gray-400">Loading packages...</p>
              </div>
            ) : (
              <>
                {filteredPackages.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredPackages.map((pkg) => (
                      <PackageCard key={pkg._id} pkg={pkg} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg">
                    <MapPin size={48} className="mx-auto mb-4 text-gray-400" />
                    <p className="text-gray-600 dark:text-gray-400 text-lg">
                  No packages found matching your filters
                </p>
              </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Packages;
