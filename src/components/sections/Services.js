import React from 'react';
import { Link } from 'react-router-dom';

const services = [
  {
    id: 1,
    icon: '🧾',
    title: 'Personal Loan',
    description: 'Flexible personal loans for all your needs with competitive interest rates and quick approval.',
  },
  {
    id: 2,
    icon: '🏢',
    title: 'Business Loan',
    description: 'Fuel your business growth with our tailored business loan solutions and working capital support.',
  },
  {
    id: 3,
    icon: '🚗',
    title: 'Vehicle Loan',
    description: 'Get your dream vehicle with our attractive vehicle loan options and minimal documentation.',
  },
  {
    id: 4,
    icon: '🏠',
    title: 'Home Loan',
    description: 'Turn your dream home into reality with our home loan solutions at competitive interest rates.',
  },
];

const Services = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0A2A66] mb-4">Our Loan Services</h2>
          <div className="w-20 h-1 bg-[#0E7C61] mx-auto"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            We offer a variety of loan products to meet your financial needs with flexible terms and competitive rates.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300">
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-[#0A2A66] mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <Link 
                to="/apply-now" 
                className="text-[#0E7C61] font-medium hover:underline inline-flex items-center"
              >
                Apply Now
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link 
            to="/loans" 
            className="inline-block bg-[#0A2A66] hover:bg-[#071d4d] text-white px-8 py-3 rounded-full font-medium transition"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
