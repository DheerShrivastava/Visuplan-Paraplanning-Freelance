import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Shield, 
  Database, 
  CheckCircle, 
  Clock, 
  Users,
  BarChart3,
  Target,
  Briefcase,
  Globe
} from 'lucide-react';

const Services = ({ region }) => {
  const navigate = useNavigate();
  const isAustralia = region === 'australia';
  const resolvedRegion = region === 'india' ? 'india' : 'australia';

  const slugify = (title) =>
    title
      .toLowerCase()
      .replace(/&/g, 'and')
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');

  const services = {
    australia: [
      {
        icon: FileText,
        title: "SOA Preparation",
        description: "Comprehensive Statement of Advice preparation with detailed analysis and recommendations tailored to your client's needs.",
        features: ["Risk profiling", "Investment analysis", "Insurance recommendations", "Retirement planning"],
        color: "from-blue-500 to-blue-600"
      },
      {
        icon: Shield,
        title: "ROA Support",
        description: "Record of Advice preparation ensuring compliance with regulatory requirements and best practices.",
        features: ["Compliance review", "Documentation", "Regulatory updates", "Quality assurance"],
        color: "from-green-500 to-green-600"
      },
      {
        icon: Database,
        title: "Data Entry Assistance",
        description: "Accurate and efficient data entry services to maintain your client database and streamline operations.",
        features: ["Client data management", "System integration", "Data validation", "Regular updates"],
        color: "from-purple-500 to-purple-600"
      },
      {
        icon: CheckCircle,
        title: "Compliance Review",
        description: "Thorough compliance checks to ensure all documentation meets regulatory standards and requirements.",
        features: ["Regulatory compliance", "Document review", "Risk assessment", "Audit support"],
        color: "from-orange-500 to-orange-600"
      },
      {
        icon: Clock,
        title: "Quick Turnaround",
        description: "Fast and efficient service delivery to meet your tight deadlines without compromising quality.",
        features: ["24-48 hour delivery", "Priority support", "Rush orders", "Quality guarantee"],
        color: "from-red-500 to-red-600"
      },
      {
        icon: Users,
        title: "Dedicated Support",
        description: "Personalized support with dedicated account managers who understand your business needs.",
        features: ["Account management", "Direct communication", "Custom workflows", "Ongoing support"],
        color: "from-teal-500 to-teal-600"
      }
    ],
    india: [
      {
        icon: Briefcase,
        title: "Financial Audit & Wealth Review",
        description: "A deep-dive session to audit taxation, investments, and structure for clarity and growth.",
        features: ["Tax review (Individual + Business)", "Investment analysis", "Business structure review", "Actionable roadmap"],
        color: "from-blue-500 to-blue-600"
      },
      {
        icon: BarChart3,
        title: "Wealth Dashboard Service",
        description: "A live, team-managed wealth dashboard for 1 year with 1 month consultancy.",
        features: ["Goal planning", "Investment mapping", "Live dashboard (1 year)", "1 month consultancy"],
        color: "from-green-500 to-green-600"
      },
      {
        icon: Target,
        title: "Business Dashboard Service",
        description: "A complete, team-managed business control system with monthly KPIs and expert guidance.",
        features: ["Free cashflow system", "Advance tax & GST", "Income/expense sheet", "Monthly KPIs updates"],
        color: "from-purple-500 to-purple-600"
      },
      {
        icon: Users,
        title: "Wealth Consultancy",
        description: "4 months of guided wealth consultancy + 1 year support for family-wide clarity and control.",
        features: ["Wealth dashboard", "Goal-linked investing", "Tax planning & risk review", "Live tracking (1 year)"],
        color: "from-orange-500 to-orange-600"
      },
      {
        icon: Globe,
        title: "Business Consultancy",
        description: "4 months of structured business consulting + 1 year implementation & tracking by team.",
        features: ["Entity structuring", "Business dashboard", "Cashflow & tax systems", "Monthly KPIs monitoring"],
        color: "from-red-500 to-red-600"
      },
      {
        icon: CheckCircle,
        title: "Lakshy 360 Program",
        description: "6 months flagship consulting combining business and wealth for a unified growth strategy.",
        features: ["Entity optimization", "Wealth dashboard", "Deep audits & mapping", "1 year combined tracking"],
        color: "from-teal-500 to-teal-600"
      }
    ]
  };

  const currentServices = services[region] || services.australia;

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-navy-900 mb-6">
            Our Services
          </h2>
          <p className="text-xl text-navy-600 max-w-3xl mx-auto leading-relaxed">
            {isAustralia 
              ? "Comprehensive paraplanning solutions designed to support Australian financial advisers"
              : "Partner with our India-based team to access world-class, high-precision wealth management support services."
            }
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="card p-8 group cursor-pointer"
              onClick={() => navigate(`/${resolvedRegion}/services/${slugify(service.title)}`)}
            >
              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-poppins font-semibold text-navy-900 mb-4">
                {service.title}
              </h3>
              
              <p className="text-navy-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <div className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center space-x-3">
                    <CheckCircle className="w-4 h-4 text-primary-600 flex-shrink-0" />
                    <span className="text-sm text-navy-600">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Hover Effect */}
              <div className="mt-6 pt-6 border-t border-gray-100">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/${resolvedRegion}/services/${slugify(service.title)}`);
                  }}
                  className={`w-full bg-gradient-to-r ${service.color} text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 opacity-0 group-hover:opacity-100`}
                >
                  Learn More
                </motion.button>
                <div className="mt-3 text-center">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/contact?service=${slugify(service.title)}&region=${resolvedRegion}`);
                    }}
                    className="text-primary-600 text-sm font-medium underline hover:text-primary-700"
                  >
                    Interest Form
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;

