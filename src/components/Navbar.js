import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Globe } from 'lucide-react';

const Navbar = ({ region, forceScrolled = false, addSpacer = true }) => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const navRef = useRef(null);
  const [navHeight, setNavHeight] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateHeight = () => {
      if (navRef.current) {
        const h = navRef.current.getBoundingClientRect().height;
        setNavHeight(h);
      }
    };
    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  // Resolve region robustly: prop -> URL path -> localStorage -> default
  const urlPath = typeof window !== 'undefined' ? window.location.pathname : '';
  const pathRegion = urlPath.includes('/india') ? 'india' : urlPath.includes('/australia') ? 'australia' : undefined;
  const storedRegion = typeof window !== 'undefined' ? localStorage.getItem('visuplan-region') : undefined;
  const effectiveRegion = region || pathRegion || storedRegion || undefined;

  const regionHomePath = effectiveRegion === 'india' ? '/india' : effectiveRegion === 'australia' ? '/australia' : '/';

  const navItems = [
    { name: 'Home', href: regionHomePath, isRoute: true },
    { name: 'About', href: '/about', isRoute: true },
    { name: 'Services', href: '#services', hasDropdown: true },
    { name: 'Paraplanning', href: '#paraplanning' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '/contact', isRoute: true },
  ];

  const serviceSlugsByRegion = {
    australia: [
      { label: 'SOA Preparation', slug: 'soa-preparation' },
      { label: 'ROA Support', slug: 'roa-support' },
      { label: 'Data Entry Assistance', slug: 'data-entry-assistance' },
      { label: 'Compliance Review', slug: 'compliance-review' },
      { label: 'Quick Turnaround', slug: 'quick-turnaround' },
      { label: 'Dedicated Support', slug: 'dedicated-support' },
    ],
    india: [
      { label: 'Financial Audit & Wealth Review', slug: 'financial-audit-and-wealth-review' },
      { label: 'Wealth Dashboard Service', slug: 'wealth-dashboard-service' },
      { label: 'Business Dashboard Service', slug: 'business-dashboard-service' },
      { label: 'Wealth Consultancy', slug: 'wealth-consultancy' },
      { label: 'Business Consultancy', slug: 'business-consultancy' },
      { label: 'Lakshy 360 Program', slug: 'lakshy-360-program' },
    ],
  };

  const regionForDropdown = (effectiveRegion || 'australia');

  const handleNavClick = (item) => {
    if (item.isRoute) {
      navigate(item.href);
    } else {
      const element = document.querySelector(item.href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  const changeRegion = () => {
    localStorage.removeItem('visuplan-region');
    try {
      sessionStorage.removeItem('cameFromIntro');
    } catch {}
    window.location.href = '/';
  };

  const scrolled = isScrolled || forceScrolled;

  return (
    <>
    <motion.nav
      ref={navRef}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => navigate(regionHomePath)}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center">
              <img 
                src="/assets/favicon.png" 
                alt="Visuplan Logo" 
                className="w-10 h-10 object-contain"
              />
            </div>
            <div>
              <h1 className="text-xl font-poppins font-bold text-navy-900">
                Visuplan
              </h1>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => {
              if (item.hasDropdown) {
                return (
                  <div
                    key={item.name}
                    className="relative"
                    onMouseEnter={() => setIsServicesOpen(true)}
                    onMouseLeave={() => setIsServicesOpen(false)}
                  >
                    <motion.button
                      whileHover={{ y: -2 }}
                      onClick={() => handleNavClick(item)}
                      className={`font-medium transition-colors duration-200 ${
                        scrolled
                          ? 'text-navy-700 hover:text-primary-600'
                          : 'text-white hover:text-primary-300'
                      }`}
                    >
                      {item.name}
                    </motion.button>
                    {isServicesOpen && (
                      <div className={`absolute left-0 top-full w-64 rounded-xl shadow-lg overflow-hidden border ${
                        scrolled ? 'bg-white border-gray-100' : 'bg-white border-gray-100'
                      }`}
                      >
                        <div className="py-2">
                          {serviceSlugsByRegion[regionForDropdown].map((svc) => (
                            <button
                              key={svc.slug}
                              onClick={() => navigate(`/${regionForDropdown}/services/${svc.slug}`)}
                              className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 text-navy-700"
                            >
                              {svc.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <motion.button
                  key={item.name}
                  whileHover={{ y: -2 }}
                  onClick={() => handleNavClick(item)}
                  className={`font-medium transition-colors duration-200 ${
                    scrolled
                      ? 'text-navy-700 hover:text-primary-600'
                      : 'text-white hover:text-primary-300'
                  }`}
                >
                  {item.name}
                </motion.button>
              );
            })}
          </div>

          {/* Region Changer & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={changeRegion}
              className={`hidden sm:flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                scrolled
                  ? 'bg-primary-100 text-primary-700 hover:bg-primary-200'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">
                {(effectiveRegion || 'australia') === 'australia' ? '🇦🇺' : '🇮🇳'} {(effectiveRegion || 'australia')?.charAt(0).toUpperCase() + (effectiveRegion || 'australia')?.slice(1)}
              </span>
            </motion.button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors duration-200 ${
                scrolled
                  ? 'text-navy-700 hover:bg-navy-100'
                  : 'text-white hover:bg-white/20'
              }`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{
            height: isMobileMenuOpen ? 'auto' : 0,
            opacity: isMobileMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="lg:hidden overflow-hidden"
        >
          <div className="py-4 space-y-2">
            {navItems.map((item, index) => (
              <motion.button
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleNavClick(item)}
                className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-colors duration-200 ${
                  scrolled
                    ? 'text-navy-700 hover:bg-navy-100'
                    : 'text-white hover:bg-white/20'
                }`}
              >
                {item.name}
              </motion.button>
            ))}
            {/* Mobile: Services submenu */}
            <div className="px-2">
              <div className={`px-2 py-1 text-xs uppercase tracking-wide ${scrolled ? 'text-navy-500' : 'text-white/70'}`}>Services</div>
              <div className="mt-1 space-y-1">
                {serviceSlugsByRegion[regionForDropdown].map((svc) => (
                  <button
                    key={svc.slug}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      navigate(`/${regionForDropdown}/services/${svc.slug}`);
                    }}
                    className={`block w-full text-left px-4 py-2 rounded-lg ${scrolled ? 'text-navy-700 hover:bg-navy-100' : 'text-white hover:bg-white/20'}`}
                  >
                    {svc.label}
                  </button>
                ))}
              </div>
            </div>
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: navItems.length * 0.1 }}
              onClick={changeRegion}
              className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-colors duration-200 ${
                isScrolled
                  ? 'text-navy-700 hover:bg-navy-100'
                  : 'text-white hover:bg-white/20'
              }`}
            >
              <Globe className="w-4 h-4 inline mr-2" />
              Change Region
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.nav>
    {addSpacer && <div style={{ height: navHeight }} />}
    </>
  );
};

export default Navbar;

