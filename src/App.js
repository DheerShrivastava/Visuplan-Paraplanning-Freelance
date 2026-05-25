import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import IntroScreen from './components/IntroScreen';
import AustraliaPage from './pages/AustraliaPage';
import IndiaPage from './pages/IndiaPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ScrollToTop from './components/ScrollToTop';
import './App.css';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<IntroScreen />} />
            <Route path="/australia" element={<AustraliaPage />} />
            <Route path="/australia/services/:slug" element={<ServiceDetailPage region="australia" />} />
            <Route path="/india" element={<IndiaPage />} />
            <Route path="/india/services/:slug" element={<ServiceDetailPage region="india" />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;

