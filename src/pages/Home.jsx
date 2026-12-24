import React from 'react';
import HeroSection from '../Components/home/HeroSection';
import StatsSection from '../Components/home/StatsSection';
import ServicesSection from '../Components/home/ServicesSection';
import RiskCalculator from '../Components/home/RiskCalculator';
import About from '../Components/home/About';
import TrustSection from '../Components/home/TrustSection';
import Testimonials from '../Components/home/Testemonials';
import PaymentSection from '../Components/home/Payment';
import Contact from '../Components/home/Contact';

const Home = () => {
  return (
    <main id="main-content" className="m-section-default min-h-screen selection:bg-[#2EB2B6] selection:text-white">
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <RiskCalculator />
      <About />
      <TrustSection />
      <Testimonials />
      <PaymentSection />
      <Contact />
    </main>
  );
};

export default Home;
