import PropTypes from 'prop-types';
import { MapPin } from 'lucide-react';

const LocationMap = ({ latitude = 28.7041, longitude = 77.1025, name = "Location" }) => {
  return (
    <div className="w-full rounded-lg overflow-hidden shadow-lg">
      <div className="relative w-full h-96 bg-gray-200 dark:bg-gray-700">
        {/* Google Maps Embed */}
        <iframe
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyDxvEHI9yvhL4mZDtLwZpAb5R5wDnLdKxU&q=${latitude},${longitude}`}
          title={name}
        ></iframe>

        {/* Fallback if no key or error */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-800 text-center p-4">
          <MapPin size={40} className="text-primary mb-2" />
          <p className="text-gray-600 dark:text-gray-400">
            {name} ({latitude.toFixed(4)}, {longitude.toFixed(4)})
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
            Google Maps requires an API key to display
          </p>
        </div>
      </div>
    </div>
  );
};

LocationMap.propTypes = {
  latitude: PropTypes.number,
  longitude: PropTypes.number,
  name: PropTypes.string,
};

export default LocationMap;
