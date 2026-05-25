import React from 'react';
import { motion } from 'framer-motion';
import { 
  Globe, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Twitter, 
  Facebook,
  ArrowUp,
  ExternalLink
} from 'lucide-react';

const Footer = ({ region }) => {
  const isAustralia = region === 'australia';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const changeRegion = () => {
    localStorage.removeItem('visuplan-region');
    window.location.href = '/';
  };

  const footerLinks = {
    australia: {
      services: [
        "Paraplanning Services",
        "Paraplanning Review",
        "Research & Tech Support",
        "Statement of Advice",
        "Record of Advice",
        "Product Comparisons"
      ],
      company: [
        "About Us",
        "Our Team",
        "Careers",
        "Partners",
        "News",
        "Contact"
      ],
      resources: [
        "Blog",
        "Case Studies",
        "White Papers",
        "Webinars",
        "Help Center",
        "API Documentation"
      ]
    },
    india: {
      services: [
        "Global Outsourcing",
        "Career Opportunities",
        "Partnership Programs",
        "Business Solutions",
        "Team Augmentation",
        "Quality Assurance"
      ],
      company: [
        "About Us",
        "Our Team",
        "Careers",
        "Partners",
        "News",
        "Contact"
      ],
      resources: [
        "Blog",
        "Success Stories",
        "Career Guide",
        "Partnership Info",
        "Help Center",
        "Resources"
      ]
    }
  };

  const currentLinks = footerLinks[region] || footerLinks.australia;

  const contactInfo = {
    australia: {
      address: "Noida Sector 62, Uttar Pradesh, India",
      phone: "+91 93541 04169",
      email: "abhinav@visuplan.in"
    },
    india: {
      address: "Tower A, Cyber City, Gurgaon, Haryana 122002",
      phone: "+91 93541 04169", 
      email: "abhinav@visuplan.in"
    }
  };

  const currentContact = contactInfo[region] || contactInfo.australia;

  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="mb-8"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center">
                    <img 
                      src="/assets/favicon.png" 
                      alt="Visuplan Logo" 
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-poppins font-bold">Visuplan</h3>
                  </div>
                </div>
                
                <p className="text-gray-300 leading-relaxed mb-6">
                  {isAustralia 
                    ? "Australia's leading paraplanning specialists, supporting financial advisers with comprehensive solutions."
                    : "Global finance expertise from India, serving international clients with world-class services."
                  }
                </p>

                {/* Social Links */}
                <div className="flex space-x-4">
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    href="#"
                    className="w-10 h-10 bg-navy-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors duration-300"
                  >
                    <Linkedin className="w-5 h-5" />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    href="#"
                    className="w-10 h-10 bg-navy-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors duration-300"
                  >
                    <Twitter className="w-5 h-5" />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    href="#"
                    className="w-10 h-10 bg-navy-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors duration-300"
                  >
                    <Facebook className="w-5 h-5" />
                  </motion.a>
                </div>
              </motion.div>
            </div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-poppins font-semibold mb-6">Services</h4>
              <ul className="space-y-3">
                {currentLinks.services.map((service, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-primary-400 transition-colors duration-300 text-sm"
                    >
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Company */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-poppins font-semibold mb-6">Company</h4>
              <ul className="space-y-3">
                {currentLinks.company.map((link, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-primary-400 transition-colors duration-300 text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-poppins font-semibold mb-6">Contact</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {currentContact.address}
                  </p>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-primary-400 flex-shrink-0" />
                  <a
                    href={`tel:${currentContact.phone}`}
                    className="text-gray-300 hover:text-primary-400 transition-colors duration-300 text-sm"
                  >
                    {currentContact.phone}
                  </a>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-primary-400 flex-shrink-0" />
                  <a
                    href={`mailto:${currentContact.email}`}
                    className="text-gray-300 hover:text-primary-400 transition-colors duration-300 text-sm"
                  >
                    {currentContact.email}
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-navy-800 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
              <p className="text-gray-400 text-sm">
                © 2025 dheershrivastava. All rights reserved.
              </p>
              
              <div className="flex items-center space-x-6">
                <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors duration-300 text-sm">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors duration-300 text-sm">
                  Terms of Service
                </a>
                <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors duration-300 text-sm">
                  Cookie Policy
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Region Changer */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={changeRegion}
                className="flex items-center space-x-2 bg-navy-800 hover:bg-navy-700 px-4 py-2 rounded-lg transition-colors duration-300 text-sm"
              >
                <Globe className="w-4 h-4" />
                <span>Change Region</span>
                <ExternalLink className="w-4 h-4" />
              </motion.button>

              {/* Back to Top */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToTop}
                className="w-10 h-10 bg-primary-600 hover:bg-primary-700 rounded-lg flex items-center justify-center transition-colors duration-300"
              >
                <ArrowUp className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

