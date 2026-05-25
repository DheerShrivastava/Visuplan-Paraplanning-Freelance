import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Users, PiggyBank } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AboutSection from '../components/AboutSection';

const StatCard = ({ value, label }) => (
  <div className="card bg-white/10 border-white/10 text-center p-6 rounded-xl">
    <div className="text-4xl font-bold text-white">{value}</div>
    <div className="text-primary-100 mt-1">{label}</div>
  </div>
);

const AboutPage = () => {
  const region = localStorage.getItem('visuplan-region') || 'australia';
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="min-h-screen">
      <Navbar region={region} forceScrolled={true} />
      <div className="bg-white">
        <AboutSection />
      </div>
      <Footer region={region} />
    </motion.div>
  );
};

export default AboutPage;


