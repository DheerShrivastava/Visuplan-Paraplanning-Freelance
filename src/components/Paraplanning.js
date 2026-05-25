import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Users, 
  CheckCircle, 
  Clock, 
  Shield, 
  ArrowRight,
  Target,
  BarChart3,
  Database,
  Send,
  Play
} from 'lucide-react';

const Paraplanning = ({ region }) => {
  const isAustralia = region === 'australia';
  const videoRef = React.useRef(null);
  const [isPlaying, setIsPlaying] = React.useState(false);

  const handleGetStartedClick = () => {
    if (region === 'india') {
      window.open(
        'https://docs.google.com/forms/d/15IElrAiIWcKgz2BLcp-RbbN700jtAB3jnGIxVskwQZ8/viewform',
        '_blank',
        'noopener,noreferrer'
      );
      return;
    }
    window.location.href = '/contact';
  };

  const processSteps = {
    australia: [
      {
        step: 1,
        title: "Submit",
        description: "Submit the task along with instructions by emailing us.",
        icon: Users,
        color: "from-blue-500 to-blue-600"
      },
      {
        step: 2,
        title: "Communicate",
        description: "We acknowledge the task request and communicate the turnaround time, costs and initial queries.",
        icon: Database,
        color: "from-green-500 to-green-600"
      },
      {
        step: 3,
        title: "Delivery",
        description: "Submission of the task along with all supporting documents.",
        icon: BarChart3,
        color: "from-purple-500 to-purple-600"
      },
      {
        step: 4,
        title: "Review",
        description: "Ongoing monitoring and adjustments as needed",
        icon: FileText,
        color: "from-orange-500 to-orange-600"
      },
      {
        step: 5,
        title: "Feedback and Rating",
        description: "Adviser provides feedback and rating for the task.",
        icon: Shield,
        color: "from-red-500 to-red-600"
      }
    ],
    india: [
      {
        step: 1,
        title: "Partnership Discussion",
        description: "Understanding your business finance and personal finance",
        icon: Users,
        color: "from-blue-500 to-blue-600"
      },
      {
        step: 2,
        title: "Team Assignment",
        description: "Assigning dedicated professionals to your projects",
        icon: Target,
        color: "from-green-500 to-green-600"
      },
      {
        step: 3,
        title: "Process Integration",
        description: "Seamless integration with your existing workflows and systems",
        icon: Database,
        color: "from-purple-500 to-purple-600"
      },
      // {
      //   step: 4,
      //   title: "Service Delivery",
      //   description: "Consistent delivery of high-quality paraplanning services",
      //   icon: FileText,
      //   color: "from-orange-500 to-orange-600"
      // },
      {
        step: 4,
        title: "Quality Assurance",
        description: "Multi-level quality checks ensuring international standards",
        icon: Shield,
        color: "from-red-500 to-red-600"
      },
      {
        step: 5,
        title: "Ongoing Support",
        description: "Continuous support and relationship management",
        icon: CheckCircle,
        color: "from-teal-500 to-teal-600"
      }
    ]
  };

  const currentSteps = processSteps[region] || processSteps.australia;

  const benefits = {
    australia: [
      "Fastest SoA Turnaround Time",
      "Team Of SMSF Experts (TOSE)",
      "Quality Assurance Process",
      "Comprehensive Solutions",
      "Expert Knowledge and Experience",
      "Cost-effective Solutions"
    ],
    india: [
      "Global expertise with local understanding",
      "Cost-effective outsourcing solutions",
      "24/7 support across time zones",
      "Scalable team augmentation",
      "International quality standards",
      "Cultural and language compatibility"
    ]
  };

  const currentBenefits = benefits[region] || benefits.australia;

  return (
    <section id="paraplanning" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-navy-900 mb-6">
            Process Infographic
          </h2>
          <p className="text-xl text-navy-600 max-w-3xl mx-auto leading-relaxed">
            How we work with financial advisers to deliver exceptional paraplanning services
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="mb-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Connection Line */}
                {index < currentSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-primary-300 to-primary-500 z-0"></div>
                )}

                <div className="card p-8 text-center relative z-10">
                  {/* Step Number */}
                  <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl`}>
                    {step.step}
                  </div>

                  {/* Icon */}
                  <div className={`w-12 h-12 bg-gradient-to-r ${step.color} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                    <step.icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-poppins font-semibold text-navy-900 mb-4">
                    {step.title}
                  </h3>
                  
                  <p className="text-navy-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Benefits List */}
          <div>
            <h3 className="text-3xl font-poppins font-bold text-navy-900 mb-6">
              Our Key Strengths
            </h3>
            
            <div className="space-y-4">
              {currentBenefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-4"
                >
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-primary-600" />
                  </div>
                  <span className="text-navy-700 font-medium">{benefit}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary mt-8 flex items-center space-x-2"
              onClick={handleGetStartedClick}
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Visual/Stats or Video (India) */}
          {region === 'india' ? (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden shadow-lg bg-black"
            >
              <div
                className="relative w-full"
                style={{ paddingTop: '177.78%' }}
                onClick={() => {
                  const el = videoRef.current;
                  if (!el) return;
                  if (el.paused) {
                    const playPromise = el.play();
                    if (playPromise && typeof playPromise.then === 'function') {
                      playPromise.then(() => setIsPlaying(true)).catch(() => {});
                    } else {
                      setIsPlaying(true);
                    }
                  } else {
                    el.pause();
                    setIsPlaying(false);
                  }
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const el = videoRef.current;
                    if (!el) return;
                    if (el.paused) {
                      const playPromise = el.play();
                      if (playPromise && typeof playPromise.then === 'function') {
                        playPromise.then(() => setIsPlaying(true)).catch(() => {});
                      } else {
                        setIsPlaying(true);
                      }
                    } else {
                      el.pause();
                      setIsPlaying(false);
                    }
                  }
                }}
              >
                {/* Play overlay when paused */}
                {!isPlaying && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-10">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 shadow-md">
                      <Play className="w-12 h-12 text-black" />
                    </div>
                  </div>
                )}
                <video
                  ref={videoRef}
                  className="absolute top-0 left-0 w-full h-full object-contain cursor-pointer"
                  src="/assets/video1.mp4"
                  preload="metadata"
                  playsInline
                  autoPlay={false}
                  controls={false}
                  muted={false}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-8 text-white"
            >
              <h4 className="text-2xl font-poppins font-bold mb-8 text-center">
                Our Experience
              </h4>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">
                    {isAustralia ? "3+" : "2+"}
                  </div>
                  <div className="text-primary-200 text-sm">
                    {isAustralia ? "Years Experience" : "Years Experience"}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">
                    {isAustralia ? "1500+" : "1000+"}
                  </div>
                  <div className="text-primary-200 text-sm">
                    {isAustralia ? "Plans Completed" : "Plans Delivered"}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">
                    {isAustralia ? "5+" : "3+"}
                  </div>
                  <div className="text-primary-200 text-sm">
                    {isAustralia ? "Trained Resources" : "Expert Team"}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">
                    {isAustralia ? "98%" : "95%"}
                  </div>
                  <div className="text-primary-200 text-sm">
                    {isAustralia ? "Client Satisfaction" : "Satisfaction Rate"}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Paraplanning;

