import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-[#0A2A66] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-6">NBFC Finance</h3>
            <p className="text-gray-300 mb-6">
              Providing reliable and secure financial solutions for all your needs with transparency and trust.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-white bg-opacity-10 hover:bg-opacity-20 p-2 rounded-full transition">
                <FaFacebookF className="text-lg" />
              </a>
              <a href="#" className="bg-white bg-opacity-10 hover:bg-opacity-20 p-2 rounded-full transition">
                <FaTwitter className="text-lg" />
              </a>
              <a href="#" className="bg-white bg-opacity-10 hover:bg-opacity-20 p-2 rounded-full transition">
                <FaLinkedinIn className="text-lg" />
              </a>
              <a href="#" className="bg-white bg-opacity-10 hover:bg-opacity-20 p-2 rounded-full transition">
                <FaInstagram className="text-lg" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-300 hover:text-white transition">Home</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white transition">About Us</Link></li>
              <li><Link to="/loans" className="text-gray-300 hover:text-white transition">Loan Products</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition">Contact Us</Link></li>
              <li><Link to="/faq" className="text-gray-300 hover:text-white transition">FAQs</Link></li>
              <li><Link to="/privacy-policy" className="text-gray-300 hover:text-white transition">Privacy Policy</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li><Link to="/personal-loan" className="text-gray-300 hover:text-white transition">Personal Loans</Link></li>
              <li><Link to="/business-loan" className="text-gray-300 hover:text-white transition">Business Loans</Link></li>
              <li><Link to="/home-loan" className="text-gray-300 hover:text-white transition">Home Loans</Link></li>
              <li><Link to="/vehicle-loan" className="text-gray-300 hover:text-white transition">Vehicle Loans</Link></li>
              <li><Link to="/loan-against-property" className="text-gray-300 hover:text-white transition">Loan Against Property</Link></li>
              <li><Link to="/credit-cards" className="text-gray-300 hover:text-white transition">Credit Cards</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6">Newsletter</h4>
            <p className="text-gray-300 mb-4">Subscribe to our newsletter for the latest updates and offers.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="px-4 py-2 w-full rounded-l-lg focus:outline-none text-gray-800"
                required
              />
              <button 
                type="submit" 
                className="bg-[#0E7C61] hover:bg-[#0a5e49] px-4 py-2 rounded-r-lg font-medium transition"
              >
                Subscribe
              </button>
            </form>
            <div className="mt-6">
              <h5 className="font-medium mb-2">Download Our App</h5>
              <div className="flex space-x-2">
                <a href="#" className="block bg-black bg-opacity-20 hover:bg-opacity-30 p-2 rounded-lg">
                  <span className="text-xs">GET IT ON</span>
                  <div className="font-medium">Google Play</div>
                </a>
                <a href="#" className="block bg-black bg-opacity-20 hover:bg-opacity-30 p-2 rounded-lg">
                  <span className="text-xs">Download on the</span>
                  <div className="font-medium">App Store</div>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; {currentYear} NBFC Finance. All Rights Reserved.
            </p>
            <div className="flex space-x-6">
              <Link to="/terms" className="text-gray-400 hover:text-white text-sm transition">Terms of Service</Link>
              <Link to="/privacy" className="text-gray-400 hover:text-white text-sm transition">Privacy Policy</Link>
              <Link to="/cookies" className="text-gray-400 hover:text-white text-sm transition">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
