import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="bg-[#0A2A66] text-white p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl md:text-2xl font-bold">NBFC Finance</Link>
        
        <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
          <Link to="/" className="hover:text-gray-300 transition">Home</Link>
          <Link to="/about" className="hover:text-gray-300 transition">About</Link>
          <Link to="/loans" className="hover:text-gray-300 transition">Loans</Link>
          <Link to="/contact" className="hover:text-gray-300 transition">Contact</Link>
          
          <div className="flex space-x-3 ml-4">
            <Link 
              to="/apply-now" 
              className="bg-[#0E7C61] hover:bg-[#0a5e49] text-white px-4 py-2 text-sm md:px-6 md:py-2 rounded-full font-medium transition whitespace-nowrap"
            >
              Apply Now
            </Link>
            <Link 
              to="/admin" 
              className="bg-[#0E7C61] hover:bg-[#0a5e49] text-white px-4 py-2 text-sm md:px-6 md:py-2 rounded-full font-medium transition whitespace-nowrap"
            >
              Admin
            </Link>
          </div>
        </div>
        
        <button 
          className="md:hidden text-white p-2 focus:outline-none"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
        </button>
      </div>
      
      <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'} bg-[#0A2A66] pb-4`}>
        <div className="flex flex-col space-y-2 px-4 pt-2">
          <Link 
            to="/" 
            className="block px-4 py-3 hover:bg-blue-700 rounded-lg transition"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link 
            to="/about" 
            className="block px-4 py-3 hover:bg-blue-700 rounded-lg transition"
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </Link>
          <Link 
            to="/loans" 
            className="block px-4 py-3 hover:bg-blue-700 rounded-lg transition"
            onClick={() => setIsMenuOpen(false)}
          >
            Loans
          </Link>
          <Link 
            to="/contact" 
            className="block px-4 py-3 hover:bg-blue-700 rounded-lg transition"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </Link>
          <div className="flex flex-col space-y-2 pt-2 border-t border-blue-800 mt-2">
            <Link 
              to="/apply-now" 
              className="bg-[#0E7C61] hover:bg-[#0a5e49] text-white px-6 py-2 rounded-full font-medium text-center transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Apply Now
            </Link>
            <Link 
              to="/admin" 
              className="bg-[#0E7C61] hover:bg-[#0a5e49] text-white px-6 py-2 rounded-full font-medium text-center transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
