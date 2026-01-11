import React from 'react';

const features = [
  {
    icon: '⚡',
    title: 'Fast Approval',
    description: 'Quick loan approval process with minimal waiting time.'
  },
  {
    icon: '💲',
    title: 'Low Interest',
    description: 'Competitive interest rates that suit your financial needs.'
  },
  {
    icon: '🔒',
    title: 'Secure Process',
    description: 'Your data security is our top priority with bank-level encryption.'
  },
  {
    icon: '🏆',
    title: 'Trusted NBFC',
    description: 'Regulated and trusted financial institution with years of experience.'
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0A2A66] mb-4">Why Choose Us</h2>
          <div className="w-20 h-1 bg-[#0E7C61] mx-auto"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            We are committed to providing the best financial solutions with transparency and integrity.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-6 bg-gray-50 rounded-xl hover:shadow-md transition duration-300">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-[#0A2A66] mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-gradient-to-r from-[#0A2A66] to-[#0E7C61] rounded-2xl p-8 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to apply for a loan?</h3>
            <p className="text-gray-200 mb-6">Get started with your application today and receive a decision within minutes.</p>
            <button className="bg-white text-[#0A2A66] hover:bg-gray-100 px-8 py-3 rounded-full font-medium transition">
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
