import React, { useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  CheckCircle2,
  Shield,
  BarChart3,
  Target,
  Briefcase,
  ClipboardCheck,
  Gauge,
  PieChart,
  Layers
} from 'lucide-react';

const SERVICE_CONTENT = {
  australia: {
    'soa-preparation': {
      title: 'SOA Preparation',
      summary: 'Comprehensive Statement of Advice preparation with detailed analysis and recommendations tailored to your client\'s needs.',
      bullets: [
        'Risk profiling and needs analysis',
        'Investment and insurance recommendations',
        'Retirement planning and projections',
        'Quality review and compliance checks'
      ]
    },
    'roa-support': {
      title: 'ROA Support',
      summary: 'Record of Advice preparation ensuring compliance with regulatory requirements and best practices.',
      bullets: [
        'Regulatory alignment and documentation',
        'Template standardisation',
        'Peer review and QA',
        'Change logs and auditor-ready trails'
      ]
    },
    'data-entry-assistance': {
      title: 'Data Entry Assistance',
      summary: 'Accurate and efficient data entry services to maintain your client database and streamline operations.',
      bullets: [
        'System integration and validation',
        'Periodic reconciliations',
        'Action trackers and hygiene checks',
        'Turnaround SLAs'
      ]
    },
    'compliance-review': {
      title: 'Compliance Review',
      summary: 'Thorough compliance checks to ensure all documentation meets regulatory standards and requirements.',
      bullets: [
        'Advice file checks',
        'Regulatory gap identification',
        'Remediation actions',
        'Ongoing monitoring'
      ]
    },
    'quick-turnaround': {
      title: 'Quick Turnaround',
      summary: 'Fast and efficient service delivery to meet your tight deadlines without compromising quality.',
      bullets: [
        'Priority queuing',
        'Weekend/after-hours coverage (by arrangement)',
        'Rapid QA cycle',
        'Progress updates'
      ]
    },
    'dedicated-support': {
      title: 'Dedicated Support',
      summary: 'Personalised support with dedicated account managers who understand your business needs.',
      bullets: [
        'Single point of contact',
        'Custom workflows and templates',
        'Regular governance meetings',
        'Performance metrics and reporting'
      ]
    }
  },
  india: {
    'financial-audit-and-wealth-review': {
      title: 'Financial Audit & Wealth Review',
      summary:
        'A deep-dive session to give you absolute clarity about your money — covering taxation (individual + business), investment analysis, and business structure review. You walk away knowing exactly what to change for better growth and peace of mind. 100% money-back guarantee if you do not find it valuable.',
      bullets: [
        'Taxation review (Individual + Business)',
        'Investment analysis and alignment to goals',
        'Business structure assessment and fixes',
        'Clear, prioritized action plan'
      ]
    },
    'wealth-dashboard-service': {
      title: 'Wealth Dashboard Service',
      summary:
        'Take control of your personal wealth with a team-managed live dashboard for 1 year, plus 1 month of direct consultancy. Track everything in real time with goal-driven insights. 100% money-back guarantee if not satisfied within the first quarter.',
      bullets: [
        'Goal planning and prioritization',
        'Investment mapping and tracking',
        'Live wealth dashboard (1 year, team-managed)',
        '1 month direct consultancy'
      ]
    },
    'business-dashboard-service': {
      title: 'Business Dashboard Service',
      summary:
        'A complete, team-managed financial control system for your business for 1 year, with expert guidance. Includes cashflow, advance tax, GST, income/expense, monthly KPIs, and custom dashboards. 100% money-back guarantee if not satisfied within the first quarter.',
      bullets: [
        'Free cashflow system',
        'Advance tax and monthly GST',
        'Income & expense dashboard',
        'Monthly KPIs update (1 year) and custom dashboard'
      ]
    },
    'wealth-consultancy': {
      title: 'Wealth Consultancy',
      summary:
        'A comprehensive 4-month guided program by Abhinav Singh Vats, followed by 1 year of continuous support from the VisuPlan Wealth team. Build a live wealth dashboard, link goals to investments, and maintain clarity with ongoing tax planning and risk reviews.',
      bullets: [
        'Wealth dashboard across debt/equity/AIFs/insurance/metals',
        'Goal-linked investment planning for each family member',
        'Ongoing tax planning and risk review',
        'Live tracking and periodic portfolio updates (1 year support)'
      ]
    },
    'business-consultancy': {
      title: 'Business Consultancy',
      summary:
        'A 4-month structured consulting program led by Abhinav Singh Vats, followed by 1 year of implementation and tracking. Optimize entity structure, set up dashboards, establish cashflow and tax systems, and align KPIs to drive growth.',
      bullets: [
        'Optimal entity structuring (Pvt Ltd, LLP, etc.)',
        'Business dashboard for cashflow/GST/taxes/KPIs',
        'System-driven reporting and process optimization',
        'Monthly KPIs monitoring (1 year)'
      ]
    },
    'lakshy-360-program': {
      title: 'Lakshy 360 Program',
      summary:
        'A 6-month flagship, all-inclusive consulting program combining Business Consultancy and Wealth Consultancy for a unified, growth-focused strategy. Backed by 1 year of combined tracking and support. 100% money-back guarantee in the first quarter.',
      bullets: [
        'Entity optimization for tax and legal strength',
        'Family Wealth Dashboard with live tracking',
        'Deep audits, strategic goal mapping, and reporting',
        '1 year combined tracking and KPI updates by team'
      ]
    }
  }
};

const ServiceDetailPage = ({ region }) => {
  const { slug } = useParams();

  useEffect(() => {
    try {
      if (region === 'india' || region === 'australia') {
        localStorage.setItem('visuplan-region', region);
      }
    } catch {}
  }, [region]);

  const content = useMemo(() => {
    const regionMap = SERVICE_CONTENT[region] || {};
    return regionMap[slug];
  }, [region, slug]);

  if (!content) {
    return (
      <motion.div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-semibold text-navy-900 mb-2">Service not found</div>
          <div className="text-navy-600">Please use the navigation to find services.</div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="min-h-screen flex flex-col bg-white">
      <Navbar region={region} forceScrolled={true} />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[60vh] pt-24 md:pt-28 pb-16 bg-gradient-to-br from-navy-900 via-navy-800 to-primary-900">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />
        </div>
        
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block px-4 py-2 bg-white/10 rounded-full mb-6">
              <span className="text-white text-sm font-semibold tracking-wide uppercase">Service Details</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-poppins font-bold text-white mb-6">
              {content.title}
            </h1>
            <p className="text-lg md:text-xl text-white max-w-3xl mx-auto leading-relaxed">
              {content.summary}
            </p>
          </div>
        </div>
      </section>

      {/* Service Features Section */}
      {/* Intro Content Section (similar to About) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">
            {/* Text Content */}
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-primary-100 rounded-full">
                <span className="text-primary-700 text-sm font-semibold tracking-wide uppercase">Overview</span>
              </div>
              <h2 className="text-3xl lg:text-5xl font-poppins font-bold text-navy-900 leading-tight">
                Why Choose
                <span className="block mt-2 italic text-primary-600">{content.title}</span>
              </h2>
              <div className="space-y-4 text-navy-700 text-lg leading-relaxed">
                <p>
                  {content.summary}
                </p>
                <p>
                  Our team combines proven methodology with modern tooling to deliver reliable outcomes, clear communication, and measurable value.
                </p>
                <p>
                  We tailor this service to your processes and preferences, with transparent timelines and quality controls.
                </p>
              </div>
            </div>

            {/* Image */}
            <div className="relative max-w-3xl mx-auto w-full">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-200 to-primary-300 rounded-3xl transform rotate-2" />
              <div className="relative rounded-3xl shadow-2xl overflow-hidden aspect-[16/9]">
                <img
                  src="/assets/1.jpg"
                  alt="Service visual"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Method/Highlights Section (cards like About) */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-5xl font-poppins font-bold text-navy-900 mb-4">
                How We <span className="italic text-primary-600">Work</span>
              </h2>
              <p className="text-lg text-navy-600 max-w-2xl mx-auto">
                A systematic approach to deliver consistent, high-quality outcomes
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: 'Discovery & Scoping', desc: 'We align on objectives, data needs, and deliverable structure.' },
                { title: 'Execution & QA', desc: 'Work proceeds in clear stages with quality checks at each step.' },
                { title: 'Review & Handover', desc: 'We walk you through outputs and apply any refinements promptly.' },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v8m-4-4h8" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-poppins font-semibold text-navy-900 mb-3">{item.title}</h3>
                  <p className="text-navy-700 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-5xl font-poppins font-bold text-navy-900 mb-4">
                What We <span className="italic text-primary-600">Deliver</span>
              </h2>
              <p className="text-lg text-navy-600 max-w-2xl mx-auto">
                Comprehensive solutions tailored to your specific needs
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {content.bullets.map((bullet, index) => {
                const featureIcons = [
                  CheckCircle2,
                  Shield,
                  BarChart3,
                  Target,
                  Briefcase,
                  ClipboardCheck,
                  Gauge,
                  PieChart,
                  Layers
                ];
                const Icon = featureIcons[index % featureIcons.length];
                return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-poppins font-semibold text-navy-900 mb-3 flex items-center">
                    <Icon className="w-5 h-5 text-primary-600 mr-2" />
                    Feature {index + 1}
                  </h3>
                  <p className="text-navy-700 leading-relaxed">
                    {bullet}
                  </p>
                </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 md:p-12 text-white">
              <h3 className="text-2xl md:text-3xl font-poppins font-bold mb-4">
                Ready to Get Started?
              </h3>
              <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
                Contact us today to discuss how our {content.title.toLowerCase()} service can support your business needs.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-primary-600 font-medium px-8 py-3 rounded-lg hover:bg-primary-50 transition-colors duration-300"
                >
                  Get Quote
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white text-white font-medium px-8 py-3 rounded-lg hover:bg-white hover:text-primary-600 transition-colors duration-300"
                >
                  Contact Us
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer region={region} />
    </motion.div>
  );
};

export default ServiceDetailPage;




