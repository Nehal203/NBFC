import React from 'react';

const steps = [
  {
    id: 1,
    icon: '📝',
    title: 'Apply Online',
    description: 'Fill out our simple online application form with your basic details.',
  },
  {
    id: 2,
    icon: '📄',
    title: 'Upload Documents',
    description: 'Submit the required documents for verification (minimal paperwork).',
  },
  {
    id: 3,
    icon: '✅',
    title: 'Get Approval',
    description: 'Get quick approval on your loan application with minimal waiting time.',
  },
  {
    id: 4,
    icon: '💰',
    title: 'Receive Amount',
    description: 'Once approved, receive the loan amount directly in your bank account.',
  },
];

const LoanProcess = () => {
  return (
    <section className="py-20 bg-[#EAF1FF]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0A2A66] mb-4">How It Works</h2>
          <div className="w-20 h-1 bg-[#0E7C61] mx-auto"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Getting a loan has never been easier. Follow these simple steps to get started.
          </p>
        </div>
        
        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -translate-y-1/2"></div>
          <div className="grid md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div key={step.id} className="bg-white p-6 rounded-xl shadow-md text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white flex items-center justify-center text-3xl shadow-md border-2 border-[#0E7C61]">
                  {step.icon}
                </div>
                <div className="md:hidden w-12 h-1 bg-gray-200 mx-auto my-4"></div>
                <h3 className="text-xl font-semibold text-[#0A2A66] mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
                <div className="hidden md:flex items-center justify-center absolute top-10 -right-10">
                  {index < steps.length - 1 && (
                    <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="text-center mt-12">
          <button className="bg-[#0E7C61] hover:bg-[#0a5e49] text-white px-8 py-3 rounded-full font-medium transition">
            Start Your Application
          </button>
        </div>
      </div>
    </section>
  );
};

export default LoanProcess;
