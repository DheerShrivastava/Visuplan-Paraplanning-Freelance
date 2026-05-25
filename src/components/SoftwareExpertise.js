import React from 'react';
import { motion } from 'framer-motion';

const SoftwareExpertise = ({ region }) => {
  const isAustralia = region === 'australia';

  const softwareLogos = {
    australia: [
      {
        name: "iress",
        src: "/assets/iress.png",
        alt: "iress"
      },
      {
        name: "Midwinter",
        src: "https://cdn.midwinter.com.au/uploads/2020/09/midwinter_logo.svg",
        alt: "Midwinter"
      },
      {
        name: "Platform+",
        src: "/assets/platform_logo.png",
        alt: "Platform+"
      },
      {
        name: "AdviserLogic",
        src: "https://riskprofiling.com/getmedia/168e368a-d83c-46f7-813e-f725b6d051ee/adviserlogic-group-logo.aspx?width=300&height=131",
        alt: "AdviserLogic"
      }
    ],
    india: [
      {
        name: "iress",
        src: "/assets/iress.png",
        alt: "iress"
      },
      {
        name: "Midwinter",
        src: "https://cdn.midwinter.com.au/uploads/2020/09/midwinter_logo.svg",
        alt: "Midwinter"
      },
      {
        name: "Platform+",
        src: "/assets/platform_logo.png",
        alt: "Platform+"
      },
      {
        name: "AdviserLogic",
        src: "https://riskprofiling.com/getmedia/168e368a-d83c-46f7-813e-f725b6d051ee/adviserlogic-group-logo.aspx?width=300&height=131",
        alt: "AdviserLogic"
      }
    ]
  };

  const currentLogos = softwareLogos[region] || softwareLogos.australia;

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-navy-900 mb-4">
            PARAPLANNING SOFTWARE EXPERTISE
          </h2>
        </motion.div>

        {/* Marquee Container */}
        <div className="relative overflow-hidden">
          <div className="flex animate-marquee-slow">
            {/* First set of logos */}
            {currentLogos.map((logo, index) => (
              <div key={`first-${index}`} className="flex-shrink-0 mx-8">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-12 md:h-16 object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {currentLogos.map((logo, index) => (
              <div key={`second-${index}`} className="flex-shrink-0 mx-8">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-12 md:h-16 object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
            {/* Third set for smoother infinite loop */}
            {currentLogos.map((logo, index) => (
              <div key={`third-${index}`} className="flex-shrink-0 mx-8">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-12 md:h-16 object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee-slow {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        
        .animate-marquee-slow {
          animation: marquee-slow 30s linear infinite;
        }
        
        .animate-marquee-slow:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default SoftwareExpertise;
