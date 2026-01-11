import React from 'react';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Services from '../components/sections/Services';
import LoanProcess from '../components/sections/LoanProcess';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import Contact from '../components/sections/Contact';

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <LoanProcess />
      <WhyChooseUs />
      <Contact />
    </>
  );
};

export default Home;
