import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="bg-[#EAF1FF] py-20">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0A2A66] mb-4 leading-tight">
            Fast & Secure <br />
            <span className="text-[#0E7C61]">Financial Solutions</span>
          </h1>
          <p className="text-lg text-gray-700 mb-8">
            Personal & Business Loans Made Easy. Get approved quickly with minimal documentation and competitive rates.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/apply-now" 
              className="bg-[#0E7C61] hover:bg-[#0a5e49] text-white px-8 py-3 rounded-full font-medium text-center transition"
            >
              Apply for Loan
            </Link>
            <Link 
              to="/contact" 
              className="bg-[#0A2A66] hover:bg-[#071d4d] text-white px-8 py-3 rounded-full font-medium text-center transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <div className="bg-white p-2 rounded-2xl shadow-xl">
            <img 
              src="https://thumbs.dreamstime.com/b/financial-services-concept-get-advice-business-investment-planning-experts-double-exposure-businessmen-wear-suits-hold-cards-to-142909982.jpg" 
              alt="Financial Solutions" 
              className="rounded-xl w-full max-w-md h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
