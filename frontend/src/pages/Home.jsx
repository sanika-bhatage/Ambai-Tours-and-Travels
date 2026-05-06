import { useState, useEffect } from 'react';
import { Truck, MapPin, Users, Award, ArrowRight } from 'lucide-react';
import HeroSearch from '../components/HeroSearch';
import PackageCard from '../components/PackageCard';
import { getPackages } from '../services/api';

const Home = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [indianDestinations] = useState([
    {
      _id: 'goa',
      name: 'Goa',
      image: 'https://images.unsplash.com/photo-1540180519016-1f0873b27a0c?w=400&h=300&fit=crop',
      price: 15000,
      location: 'Goa',
      duration: 3,
      description: 'Beautiful beaches and vibrant nightlife',
    },
    {
      _id: 'manali',
      name: 'Manali',
      image: 'https://images.unsplash.com/photo-1584258395688-404329f51e04?w=400&h=300&fit=crop',
      price: 18000,
      location: 'Himachal Pradesh',
      duration: 4,
      description: 'Mountain adventure and scenic beauty',
    },
    {
      _id: 'kerala',
      name: 'Kerala',
      image: 'https://images.unsplash.com/photo-1597422244686-7e5aa5ce2b76?w=400&h=300&fit=crop',
      price: 20000,
      location: 'Kerala',
      duration: 4,
      description: 'Backwaters and lush green landscapes',
    },
    {
      _id: 'kashmir',
      name: 'Kashmir',
      image: 'https://images.unsplash.com/photo-1585425149400-cf4323caf5a9?w=400&h=300&fit=crop',
      price: 22000,
      location: 'Jammu & Kashmir',
      duration: 5,
      description: 'Paradise on earth with snow-capped mountains',
    },
    {
      _id: 'rajasthan',
      name: 'Rajasthan',
      image: 'https://images.unsplash.com/photo-1596693206267-b8d4e7f0d5a0?w=400&h=300&fit=crop',
      price: 19000,
      location: 'Rajasthan',
      duration: 4,
      description: 'Palaces, forts, and desert landscapes',
    },
    {
      _id: 'ladakh',
      name: 'Ladakh',
      image: 'https://images.unsplash.com/photo-1612883723875-a9e4efe9f8a3?w=400&h=300&fit=crop',
      price: 25000,
      location: 'Ladakh',
      duration: 6,
      description: 'High altitude adventure and stark beauty',
    },
  ]);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await getPackages();
        setPackages(response.data.slice(0, 6));
      } catch (error) {
        console.error('Error fetching packages:', error);
        setPackages(indianDestinations);
      } finally {
        setLoading(false);
      }
    };
    fetchPackages();
  }, []);

  const offers = [
    { id: 1, title: 'Summer Sale', discount: '30% OFF', image: 'https://images.unsplash.com/photo-1552632346-6da6ee62e5fb?w=300&h=200&fit=crop' },
    { id: 2, title: 'Group Discount', discount: 'Up to 25%', image: 'https://images.unsplash.com/photo-1533900473688-331aae04aceb?w=300&h=200&fit=crop' },
    { id: 3, title: 'Early Bird', discount: '20% OFF', image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=300&h=200&fit=crop' },
  ];

  const whyChooseUs = [
    { icon: Award, title: '20+ Years Experience', desc: 'Leading travel company with proven track record' },
    { icon: Truck, title: 'Best Prices', desc: 'Guaranteed lowest prices on all packages' },
    { icon: Users, title: '24/7 Support', desc: 'Dedicated customer support team always ready' },
    { icon: MapPin, title: '500+ Destinations', desc: 'Explore destinations across the globe' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSearch />

      {/* Indian Destinations */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Explore Indian Destinations
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Discover the beauty and diversity of India
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {indianDestinations.map((dest) => (
              <PackageCard key={dest._id} pkg={dest} />
            ))}
          </div>
        </div>
      </section>

      {/* Offers Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Special Offers
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Limited time deals you won&apos;t want to miss
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offers.map((offer) => (
              <div
                key={offer.id}
                className="relative h-48 rounded-lg overflow-hidden group cursor-pointer"
              >
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center text-white hover:bg-opacity-50 transition-all">
                  <h3 className="text-2xl font-bold mb-2">{offer.title}</h3>
                  <p className="text-3xl font-bold text-primary">{offer.discount}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose Ambai Travel?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Reasons to book with us
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item) => {
              const IconComponent = item.icon;
              return (
                <div key={item.title} className="text-center p-6 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <div className="inline-block p-4 bg-primary bg-opacity-10 rounded-full mb-4">
                    <IconComponent size={32} className="text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trending Packages */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                Trending Packages
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Most popular travel packages
              </p>
            </div>
            <a
              href="/packages"
              className="hidden md:flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all"
            >
              View All <ArrowRight size={20} />
            </a>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400">Loading packages...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {(packages.length > 0 ? packages : indianDestinations.slice(0, 3)).map((pkg) => (
                <PackageCard key={pkg._id} pkg={pkg} />
              ))}
            </div>
          )}

          <div className="md:hidden flex justify-center">
            <a
              href="/packages"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-orange-600 transition-colors font-bold"
            >
              View All Packages <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-secondary to-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready for Your Next Adventure?</h2>
          <p className="text-lg mb-8 text-gray-100">
            Join thousands of travelers who have booked with Ambai Travel
          </p>
          <a
            href="/packages"
            className="inline-block px-8 py-3 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition-colors"
          >
            Explore Packages Now
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
