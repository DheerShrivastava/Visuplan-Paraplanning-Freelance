import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Paraplanning from '../components/Paraplanning';
import Pricing from '../components/Pricing';
import SoftwareExpertise from '../components/SoftwareExpertise';
import Blog from '../components/Blog';
import Footer from '../components/Footer';
import FloatingRobot from '../components/FloatingRobot';

const AustraliaPage = () => {
  useEffect(() => {
    try {
      localStorage.setItem('visuplan-region', 'australia');
    } catch {}
  }, []);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-20 lg:pt-24"
    >
      <Navbar region="australia" addSpacer={false} />
      <Hero region="australia" />
      <About region="australia" />
      <Services region="australia" />
      <Paraplanning region="australia" />
      <Pricing region="australia" />
      <SoftwareExpertise region="australia" />
      <Blog region="australia" />
      <Footer region="australia" />
      <FloatingRobot calendlyUrl="https://calendly.com/abhinav-visuplan/new-meeting" />
    </motion.div>
  );
};

export default AustraliaPage;

