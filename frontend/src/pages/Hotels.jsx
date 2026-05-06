import { Hotel } from 'lucide-react';

const Hotels = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center py-20">
          <Hotel size={64} className="mx-auto mb-4 text-primary opacity-50" />
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Hotels</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Find and book the perfect hotel for your stay
          </p>
          <p className="text-gray-500 dark:text-gray-400 mt-4">
            This feature is coming soon. For now, explore our travel packages!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hotels;
