import React from 'react';
import { Users, Shield, Target, TrendingUp, Award, Briefcase, GraduationCap } from 'lucide-react';

const AboutSection = () => {
  const stats = [
    { number: '10K+', label: 'Projects Completed', delay: '0ms' },
    { number: '2,500+', label: 'Happy Clients', delay: '100ms' },
    { number: '15+', label: 'Years of Excellence', delay: '200ms' },
  ];

  const missions = [
    {
      icon: Users,
      title: 'Empowering Teams',
      description: 'Making strategic planning simple and accessible for everyone.',
      gradient: 'from-primary-600 to-primary-500',
    },
    {
      icon: Shield,
      title: 'Enhancing Security',
      description: 'Using cutting-edge encryption to protect your strategic data and decisions.',
      gradient: 'from-primary-500 to-primary-600',
    },
  ];

  return (
    <div className="min-h-screen bg-white relative">
      {/* Subtle gradient background to match site theme */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-navy-50 pointer-events-none" />

      {/* Hero Section (full section with blue-themed people background) */}
      <section
        className="relative overflow-hidden min-h-[78vh] lg:min-h-[85vh] pt-32 lg:pt-44 pb-16 bg-gradient-to-br from-navy-900 via-navy-800 to-primary-900"
      >
        {/* Blue overlay for theme and contrast */}
        <div className="absolute inset-0 bg-gradient-to-br from-navy-900/85 via-navy-800/80 to-primary-900/75" />
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 opacity-15">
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
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-poppins font-bold text-white mb-6">
              Building a Strategic
              <span className="block mt-2 italic bg-gradient-to-r from-primary-300 to-primary-200 bg-clip-text text-transparent">
                Planning Future
              </span>
            </h1>
            <p className="text-lg md:text-xl text-white max-w-2xl mx-auto leading-relaxed">
              We help organizations visualize, protect, and seamlessly execute their strategic plans with confidence.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-12">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center hover:bg-white/15 transition-all duration-300 hover:scale-105"
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-white text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Content Section */}
      <section className="py-16 lg:py-24">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">
            {/* Text Content */}
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-primary-100 rounded-full">
                <span className="text-primary-700 text-sm font-semibold tracking-wide uppercase">Our Story</span>
              </div>
              <h2 className="text-3xl lg:text-5xl font-poppins font-bold text-navy-900 leading-tight">
                Empowering You to Secure Your
                <span className="block mt-2 italic text-primary-600">Vision & Strategy</span>
              </h2>
              <div className="space-y-4 text-navy-700 text-lg leading-relaxed">
                <p>
                  Founded with a vision to modernize strategic planning, Visuplan provides cutting-edge digital tools that simplify financial management and transformational planning.
                </p>
                <p>
                  We bring together innovative technology and expert consultation, empowering organizations to visualize their future, protect their assets, and execute plans with precision.
                </p>
                <p>
                  Our platform combines intuitive design with powerful analytics, ensuring that strategic planning is accessible to everyone—from startups to enterprise organizations.
                </p>
              </div>
            </div>

            {/* Team Image */}
            <div className="relative max-w-3xl mx-auto w-full">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-200 to-primary-300 rounded-3xl transform rotate-2" />
              <div className="relative rounded-3xl shadow-2xl overflow-hidden aspect-[16/9]">
                <img
                  src="/assets/1.jpg"
                  alt="Visuplan Professional Team"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-5xl font-poppins font-bold text-navy-900 mb-4">
                Our <span className="italic text-primary-600">Mission</span>
              </h2>
              <p className="text-lg text-navy-600 max-w-2xl mx-auto">Committed to excellence in every aspect of strategic planning</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 items-center">
              {/* Mission Image */}
              <div className="relative lg:order-2 max-w-3xl mx-auto w-full">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-200 to-primary-300 rounded-3xl transform -rotate-2" />
                <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[16/9]">
                  <img
                    src="/assets/2.jpg"
                    alt="Strategic Planning Excellence"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Mission Cards */}
              <div className="space-y-6 lg:order-1">
                {missions.map((mission, index) => {
                  const Icon = mission.icon;
                  return (
                    <div
                      key={mission.title}
                      className="group bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
                      style={{ transitionDelay: `${index * 100}ms` }}
                    >
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${mission.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="text-2xl font-poppins font-bold text-navy-900 mb-3">{mission.title}</h3>
                      <p className="text-navy-700 leading-relaxed">{mission.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary-50 via-white to-navy-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-2 bg-primary-100 rounded-full mb-4">
                <span className="text-primary-700 text-sm font-semibold tracking-wide uppercase">Leadership</span>
              </div>
              <h2 className="text-3xl lg:text-5xl font-poppins font-bold text-navy-900 mb-4">
                Meet Our <span className="italic text-primary-600">Founder</span>
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Founder Photo */}
              <div className="relative max-w-2xl mx-auto w-full">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-200 to-primary-300 rounded-3xl transform rotate-2" />
                <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/2]">
                  <img 
                    src="/assets/3.jpg" 
                    alt="Founder" 
                    className="w-full h-full object-cover"
                    style={{ 
                      objectPosition: 'center 30%',
                      transform: 'scale(1.1)'
                    }}
                  />
                </div>
              </div>

              {/* Founder Info */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-3xl lg:text-4xl font-poppins font-bold text-navy-900 mb-2">Abhinav Singh Vats</h3>
                  <p className="text-xl text-primary-600 font-semibold mb-4">Founder & CEO</p>
                  <p className="text-lg text-navy-700 leading-relaxed">
                    With over 20 years of experience in strategic planning and business transformation, Abhinav founded Visuplan to revolutionize how organizations approach their long-term vision.
                  </p>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      icon: Briefcase,
                      title: '20+ Years Experience',
                      description: 'Led strategic initiatives at Fortune 500 companies and global consulting firms',
                    },
                    {
                      icon: GraduationCap,
                      title: 'Academic Excellence',
                      description: 'MBA from Harvard Business School, BS in Computer Science from MIT',
                    },
                    {
                      icon: Award,
                      title: 'Industry Recognition',
                      description: 'Named Top 50 Business Strategist by Strategy & Leadership Magazine',
                    },
                  ].map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <div key={item.title} className="flex gap-4 items-start">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center flex-shrink-0">
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-navy-900 mb-1">{item.title}</h4>
                          <p className="text-navy-700 text-sm">{item.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <blockquote className="italic text-navy-900 text-lg">
                    "Our mission is to empower every organization to visualize their future with clarity and execute their strategy with confidence."
                  </blockquote>
                  <p className="text-navy-600 mt-2">— Abhinav Singh Vats</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-5xl font-poppins font-bold text-navy-900 mb-4">
                Why Choose <span className="italic text-primary-600">Visuplan</span>
              </h2>
              <p className="text-lg text-navy-600 max-w-2xl mx-auto">The trusted platform for modern strategic planning</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Target, title: 'Precision Planning', description: 'Data-driven insights for accurate forecasting' },
                { icon: Shield, title: 'Secure Platform', description: 'Enterprise-grade security for your data' },
                { icon: Users, title: 'Expert Support', description: 'Dedicated team to guide your success' },
                { icon: TrendingUp, title: 'Proven Results', description: 'Track record of successful outcomes' },
              ].map((value) => {
                const IconComponent = value.icon;
                return (
                  <div key={value.title} className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-poppins font-semibold text-navy-900 mb-2">{value.title}</h3>
                    <p className="text-navy-700">{value.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutSection;


