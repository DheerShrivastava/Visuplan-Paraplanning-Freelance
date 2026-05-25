import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, Star } from 'lucide-react';

const Pricing = ({ region }) => {
  const isAustralia = region === 'australia';

  const pricingPlans = {
    australia: [
      {
        name: "Ad Hoc Service",
        description: "Flexible, pay-as-you-go paraplanning support for on-demand needs.",
        features: [
          { text: "Access to Skilled Paraplanners", included: true },
          { text: "Ongoing Support & Collaboration", included: true },
          { text: "No Long-Term Commitment", included: true },
          { text: "Dedicated Paraplanner", included: false },
          { text: "Priority Turnaround Time", included: false },
          { text: "Unlimited Amendments", included: false }
        ],
        color: "from-blue-500 to-blue-600",
        popular: false
      },
      {
        name: "Part-Time Dedicated Paraplanner",
        description: "A committed paraplanner for consistent support without a full-time commitment.",
        features: [
          { text: "Dedicated Paraplanner", included: true },
          { text: "Priority Turnaround Time", included: true },
          { text: "Unlimited Amendments", included: true },
          { text: "Access to Skilled Paraplanners", included: true },
          { text: "Ongoing Support & Collaboration", included: true },
          { text: "No Long-Term Commitment", included: true }
        ],
        color: "from-green-500 to-green-600",
        popular: true
      },
      {
        name: "Full-Time Dedicated Paraplanner",
        description: "Exclusive, full-time paraplanning assistance tailored to your business.",
        features: [
          { text: "Dedicated Paraplanner", included: true },
          { text: "Priority Turnaround Time", included: true },
          { text: "Unlimited Amendments", included: true },
          { text: "Access to Skilled Paraplanners", included: true },
          { text: "Ongoing Support & Collaboration", included: true },
          { text: "No Long-Term Commitment", included: true }
        ],
        color: "from-purple-500 to-purple-600",
        popular: false
      }
    ],
    india: [
      {
        name: "Basic Partnership",
        description: "Entry-level partnership for small-scale operations.",
        features: [
          { text: "Basic Support", included: true },
          { text: "Email Communication", included: true },
          { text: "Standard Turnaround", included: true },
          { text: "Dedicated Manager", included: false },
          { text: "Priority Support", included: false },
          { text: "Custom Solutions", included: false }
        ],
        color: "from-blue-500 to-blue-600",
        popular: false
      },
      {
        name: "Professional Partnership",
        description: "Comprehensive partnership for growing businesses.",
        features: [
          { text: "Dedicated Manager", included: true },
          { text: "Priority Support", included: true },
          { text: "Custom Solutions", included: true },
          { text: "Basic Support", included: true },
          { text: "Email Communication", included: true },
          { text: "Standard Turnaround", included: true }
        ],
        color: "from-green-500 to-green-600",
        popular: true
      },
      {
        name: "Enterprise Partnership",
        description: "Full-scale partnership for large organizations.",
        features: [
          { text: "Dedicated Manager", included: true },
          { text: "Priority Support", included: true },
          { text: "Custom Solutions", included: true },
          { text: "Basic Support", included: true },
          { text: "Email Communication", included: true },
          { text: "Standard Turnaround", included: true }
        ],
        color: "from-purple-500 to-purple-600",
        popular: false
      }
    ]
  };

  const currentPlans = pricingPlans[region] || pricingPlans.australia;

  return (
    <section id="pricing" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-navy-900 mb-6">
            Our Flexible Pricing
          </h2>
          <p className="text-xl text-navy-600 max-w-3xl mx-auto leading-relaxed">
            CHOOSE A PLAN THAT'S RIGHT FOR YOU.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {currentPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative card p-8 ${plan.popular ? 'ring-2 ring-primary-500 scale-105 pt-10' : ''}`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-1">
                    <Star className="w-4 h-4" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-poppins font-bold text-navy-900 mb-4">
                  {plan.name}
                </h3>
                <p className="text-navy-600 leading-relaxed">
                  {plan.description}
                </p>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center space-x-3">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    ) : (
                      <X className="w-5 h-5 text-red-400 flex-shrink-0" />
                    )}
                    <span className={`text-sm ${feature.included ? 'text-navy-700' : 'text-gray-400'}`}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full bg-gradient-to-r ${plan.color} text-white font-medium py-3 px-6 rounded-lg transition-all duration-300`}
              >
                Get Started
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-poppins font-bold text-navy-900 mb-4">
              Need a Custom Solution?
            </h3>
            <p className="text-navy-600 mb-6">
              Contact us to discuss your specific requirements and we'll create a tailored plan that fits your needs.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Contact Us
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;






