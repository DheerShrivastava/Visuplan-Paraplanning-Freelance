import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle,
  Globe,
  MessageCircle,
  Calendar
} from 'lucide-react';

const Contact = ({ region }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isAustralia = region === 'australia';

  const contactInfo = {
    australia: {
      title: "Get in Touch",
      subtitle: "Ready to streamline your paraplanning? Contact us today to discuss how we can support your practice.",
      office: {
        name: "Visuplan Paraplanning Australia",
        address: "Noida Sector 62, Uttar Pradesh, India",
        phone: "+91 93541 04169",
        email: "abhinav@visuplan.in",
        hours: "Monday - Friday: 9:00 AM - 6:00 PM IST"
      },
      services: [
        "Paraplanning Services",
        "SOA Preparation", 
        "SMSF Expertise",
        "Quality Assurance"
      ]
    },
    india: {
      title: "Connect with Us",
      subtitle: "Interested in partnership opportunities or career prospects? Let's discuss how we can work together.",
      office: {
        name: "Visuplan Paraplanning India",
        address: "Tower A, Cyber City, Gurgaon, Haryana 122002",
        phone: "+91 93541 04169",
        email: "abhinav@visuplan.in",
        hours: "Monday - Friday: 9:00 AM - 6:00 PM IST"
      },
      services: [
        "Global Outsourcing",
        "Career Opportunities",
        "Partnership Programs",
        "Team Augmentation"
      ]
    }
  };

  const currentInfo = contactInfo[region] || contactInfo.australia;

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', company: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-navy-900 mb-6">
            {currentInfo.title}
          </h2>
          <p className="text-xl text-navy-600 max-w-3xl mx-auto leading-relaxed">
            {currentInfo.subtitle}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="card p-8"
          >
            <h3 className="text-2xl font-poppins font-bold text-navy-900 mb-6">
              Send us a Message
            </h3>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h4 className="text-xl font-poppins font-semibold text-navy-900 mb-2">
                  Message Sent Successfully!
                </h4>
                <p className="text-navy-600">
                  We'll get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-300"
                      placeholder="Your full name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-300"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-2">
                    Company/Organization
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-300"
                    placeholder="Your company name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-300 resize-none"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                >
                  <Send className="w-5 h-5" />
                  <span>Send Message</span>
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Office Info */}
            <div className="card p-8">
              <h3 className="text-2xl font-poppins font-bold text-navy-900 mb-6">
                {currentInfo.office.name}
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-1">Address</h4>
                    <p className="text-navy-600">{currentInfo.office.address}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-1">Phone</h4>
                    <p className="text-navy-600">{currentInfo.office.phone}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-1">Email</h4>
                    <p className="text-navy-600">{currentInfo.office.email}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-1">Business Hours</h4>
                    <p className="text-navy-600">{currentInfo.office.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Services */}
            <div className="card p-8">
              <h3 className="text-xl font-poppins font-bold text-navy-900 mb-6">
                {isAustralia ? "Our Services" : "What We Offer"}
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                {currentInfo.services.map((service, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0" />
                    <span className="text-navy-700 font-medium text-sm">{service}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="card p-6 text-center hover:shadow-lg transition-all duration-300"
              >
                <MessageCircle className="w-8 h-8 text-primary-600 mx-auto mb-3" />
                <h4 className="font-semibold text-navy-900 mb-1">Live Chat</h4>
                <p className="text-sm text-navy-600">Get instant support</p>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="card p-6 text-center hover:shadow-lg transition-all duration-300"
              >
                <Calendar className="w-8 h-8 text-primary-600 mx-auto mb-3" />
                <h4 className="font-semibold text-navy-900 mb-1">Book Meeting</h4>
                <p className="text-sm text-navy-600">Schedule a call</p>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

