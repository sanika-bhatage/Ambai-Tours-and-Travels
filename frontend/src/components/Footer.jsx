import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
                A
              </div>
              <span className="text-xl font-bold text-white">Ambai Travel</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Your trusted partner for unforgettable travel experiences across India and the world.
            </p>
            <div className="flex gap-4">
              <Facebook size={20} className="hover:text-primary cursor-pointer transition-colors" />
              <Twitter size={20} className="hover:text-primary cursor-pointer transition-colors" />
              <Instagram size={20} className="hover:text-primary cursor-pointer transition-colors" />
              <Linkedin size={20} className="hover:text-primary cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/packages" className="text-sm hover:text-primary transition-colors">
                  Packages
                </Link>
              </li>
              <li>
                <Link to="/foreign-tours" className="text-sm hover:text-primary transition-colors">
                  Foreign Tours
                </Link>
              </li>
              <li>
                <Link to="/profile" className="text-sm hover:text-primary transition-colors">
                  My Bookings
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <a href="/flights" className="text-sm hover:text-primary transition-colors">
                  Flights
                </a>
              </li>
              <li>
                <a href="/hotels" className="text-sm hover:text-primary transition-colors">
                  Hotels
                </a>
              </li>
              <li>
                <a href="/buses" className="text-sm hover:text-primary transition-colors">
                  Buses
                </a>
              </li>
              <li>
                <a href="/packages" className="text-sm hover:text-primary transition-colors">
                  Holiday Packages
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone size={16} className="text-primary mt-1 flex-shrink-0" />
                <span className="text-sm">+91-9876543210</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="text-primary mt-1 flex-shrink-0" />
                <span className="text-sm">support@ambaitravel.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-primary mt-1 flex-shrink-0" />
                <span className="text-sm">123 Travel Street, New Delhi, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <p className="text-sm text-gray-400">
              © {currentYear} Ambai Travel Platform. All rights reserved.
            </p>
            <div className="flex gap-6 md:justify-end">
              <button className="text-sm text-gray-400 hover:text-primary transition-colors">
                Privacy Policy
              </button>
              <button className="text-sm text-gray-400 hover:text-primary transition-colors">
                Terms of Service
              </button>
              <button className="text-sm text-gray-400 hover:text-primary transition-colors">
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
