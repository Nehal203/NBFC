import React from 'react';

const About = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0A2A66] mb-4">About Us</h2>
          <div className="w-20 h-1 bg-[#0E7C61] mx-auto"></div>
        </div>
        
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg text-gray-700 mb-8">
            We are a trusted NBFC (Non-Banking Financial Company) committed to providing quick and secure loan solutions 
            with minimal documentation and easy approval processes. Our mission is to make financial assistance 
            accessible to everyone, whether you need funds for personal needs, business expansion, or any other 
            financial requirement.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="p-6 bg-gray-50 rounded-lg">
              <div className="text-4xl text-[#0E7C61] mb-4">10+</div>
              <h3 className="text-xl font-semibold text-[#0A2A66] mb-2">Years Experience</h3>
              <p className="text-gray-600">Serving customers with financial solutions</p>
            </div>
            
            <div className="p-6 bg-gray-50 rounded-lg">
              <div className="text-4xl text-[#0E7C61] mb-4">50K+</div>
              <h3 className="text-xl font-semibold text-[#0A2A66] mb-2">Happy Customers</h3>
              <p className="text-gray-600">Who trust us with their financial needs</p>
            </div>
            
            <div className="p-6 bg-gray-50 rounded-lg">
              <div className="text-4xl text-[#0E7C61] mb-4">24/7</div>
              <h3 className="text-xl font-semibold text-[#0A2A66] mb-2">Customer Support</h3>
              <p className="text-gray-600">Dedicated team to assist you anytime</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
