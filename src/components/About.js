import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Users, Award, TrendingUp, Shield } from 'lucide-react';

const About = ({ region }) => {
  const isAustralia = region === 'australia';

  const aboutContent = {
    australia: {
      title: "ABOUT VISUPLAN",
      subtitle: "Professional Paraplanning Services",
      description: "VisuPlan is a professional paraplanning service provider offering expert financial planning solutions, SMSF expertise, and comprehensive SoA services. We combine technical knowledge with efficient processes to deliver high-quality paraplanning support to financial advisers, helping them focus on their clients while we handle the technical aspects of financial planning.",
      values: [
        {
          icon: Target,
          title: "Mission",
          description: "To empower financial advisers with seamless paraplanning solutions that enhance client outcomes and business efficiency."
        },
        {
          icon: Eye,
          title: "Vision", 
          description: "To be Australia's most trusted paraplanning partner, recognized for excellence, innovation, and unwavering commitment to quality."
        },
        {
          icon: Users,
          title: "Values",
          description: "Integrity, professionalism, accuracy, and client-focused service are the cornerstones of everything we do."
        }
      ]
    },
    india: {
      title: "Our India Operations",
      subtitle: "Leveraging global expertise with local understanding to deliver world-class paraplanning services.",
      description: "Our India-based team brings together international best practices with deep understanding of global financial markets. We provide comprehensive paraplanning support to financial advisers worldwide while offering exciting career opportunities for talented professionals in India.",
      values: [
        {
          icon: TrendingUp,
          title: "Growth",
          description: "We're expanding our India operations to serve global clients while creating career opportunities for local talent."
        },
        {
          icon: Shield,
          title: "Quality",
          description: "Maintaining the highest international standards while leveraging India's expertise in financial services."
        },
        {
          icon: Users,
          title: "Partnership",
          description: "Building strong partnerships with financial advisers globally through our India-based expertise."
        }
      ]
    }
  };

  const content = aboutContent[region] || aboutContent.australia;

  return (
    <section id="about" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-navy-900 mb-6">
            {content.title}
          </h2>
          <p className="text-xl text-navy-600 max-w-3xl mx-auto leading-relaxed">
            {content.subtitle}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-navy-700 leading-relaxed mb-8">
              {content.description}
            </p>
            <div className="mt-6">
              <a
                href={region === 'india' ? 'https://docs.google.com/forms/d/15IElrAiIWcKgz2BLcp-RbbN700jtAB3jnGIxVskwQZ8/viewform' : '/about'}
                target={region === 'india' ? '_blank' : '_self'}
                rel={region === 'india' ? 'noopener noreferrer' : undefined}
                className="btn-primary inline-flex items-center px-6 py-3 rounded-lg"
              >
                Know more
              </a>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h4 className="font-poppins font-semibold text-navy-900 mb-2">
                    {isAustralia ? 'Certified Expertise' : 'Global Standards'}
                  </h4>
                  <p className="text-navy-600">
                    {isAustralia 
                      ? 'Our team holds relevant qualifications and stays updated with Australian financial regulations.'
                      : 'We maintain international quality standards while leveraging India\'s expertise in financial services.'
                    }
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl p-8 text-white">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">
                    {isAustralia ? '3+' : '2+'}
                  </div>
                  <div className="text-primary-200 text-sm">
                    {isAustralia ? 'Years of Experience' : 'Years Experience'}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">
                    {isAustralia ? '1500+' : '1000+'}
                  </div>
                  <div className="text-primary-200 text-sm">
                    {isAustralia ? 'Plans Completed' : 'Plans Delivered'}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">
                    {isAustralia ? '5+' : '3+'}
                  </div>
                  <div className="text-primary-200 text-sm">
                    {isAustralia ? 'Trained Resources' : 'Expert Team'}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">
                    {isAustralia ? '98%' : '95%'}
                  </div>
                  <div className="text-primary-200 text-sm">
                    {isAustralia ? 'Client Satisfaction' : 'Satisfaction Rate'}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {content.values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="card p-8 text-center"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <value.icon className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-poppins font-semibold text-navy-900 mb-4">
                {value.title}
              </h3>
              <p className="text-navy-600 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;

