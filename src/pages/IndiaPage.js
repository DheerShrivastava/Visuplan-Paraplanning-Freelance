import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Paraplanning from '../components/Paraplanning';
import Blog from '../components/Blog';
import Footer from '../components/Footer';
import FloatingRobot from '../components/FloatingRobot';
import About from '../components/About';

const IndiaPage = () => {
  useEffect(() => {
    try {
      localStorage.setItem('visuplan-region', 'india');
    } catch {}
  }, []);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-20 lg:pt-24"
    >
      <Navbar region="india" addSpacer={false} />
      <Hero region="india" />
      <About region="india" />
      <Services region="india" />
      <Paraplanning region="india" />
      <Blog region="india" />
      <Footer region="india" />
      <FloatingRobot calendlyUrl="https://calendly.com/abhinav-visuplan/new-meeting" />
    </motion.div>
  );
};

export default IndiaPage;

