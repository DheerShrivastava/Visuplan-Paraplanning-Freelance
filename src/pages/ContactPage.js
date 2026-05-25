import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ContactPage = () => {
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchParams] = useSearchParams();
  
  // Get service and region from URL params if available
  const serviceParam = searchParams.get('service');
  const regionParam = searchParams.get('region');
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
    >
      <Navbar region={localStorage.getItem('visuplan-region') || 'australia'} forceScrolled={true} />
      <section className="section-padding pt-36 md:pt-40">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-poppins font-bold text-navy-900 mb-4">Contact Us</h1>
          <p className="text-lg text-navy-600 mb-8 max-w-3xl">We’d love to hear from you. Reach out and our team will get back to you promptly.</p>

          {/* Top CTA: Book a call now */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 card p-6 mb-10">
            <div>
              <h2 className="text-2xl font-semibold text-navy-900">Book a call now</h2>
              <p className="text-navy-600">Schedule a time that works for you with our team.</p>
            </div>
            <button
              type="button"
              onClick={() => window.open('https://calendly.com/abhinav-visuplan/new-meeting', '_blank', 'noopener,noreferrer')}
              className="btn-primary px-6 py-3 rounded-lg"
            >
              Book
            </button>
          </div>

          {/* Two-column layout: left info cards, right enquiry form */}
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Left: two info cards */}
            <div className="space-y-8">
              <div className="card p-8">
                <h2 className="text-2xl font-semibold text-navy-900 mb-4">General Enquiries</h2>
                <div className="space-y-2 text-navy-700">
                  <p>Email: <a className="text-primary-600 underline" href="mailto:abhinav@visuplan.in">abhinav@visuplan.in</a></p>
                  <p>Phone: <a className="text-primary-600 underline" href="tel:+919354104169">+91 93541 04169</a></p>
                </div>
              </div>
              <div className="card p-8">
                <h2 className="text-2xl font-semibold text-navy-900 mb-4">India Office</h2>
                <div className="space-y-2 text-navy-700">
                  <p>Email: <a className="text-primary-600 underline" href="mailto:abhinav@visuplan.in">abhinav@visuplan.in</a></p>
                  <p>Phone: <a className="text-primary-600 underline" href="tel:+919354104169">+91 93541 04169</a></p>
                </div>
              </div>
            </div>

            {/* Right: enquiry form */}
            <div className="card p-8">
              <h2 className="text-2xl font-semibold text-navy-900 mb-6">Enquiry Form</h2>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setIsSubmitting(true);
                  setResult("Sending....");
                  
                  const formData = new FormData(e.target);
                  formData.append("access_key", "6ea1caba-1b33-4d34-a716-aee183179463");
                  
                  // Add subject for email
                  const subject = serviceParam 
                    ? `Enquiry for ${serviceParam.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} - Visuplan`
                    : "New Enquiry - Visuplan";
                  formData.append("subject", subject);
                  
                  // Add service and region if available from URL params
                  if (serviceParam) {
                    formData.append("service", serviceParam);
                  }
                  if (regionParam) {
                    formData.append("region", regionParam);
                  }

                  // Add from_name for better email formatting
                  formData.append("from_name", "Visuplan Contact Form");

                  try {
                    console.log("Submitting form to Web3Forms...");
                    const response = await fetch("https://api.web3forms.com/submit", {
                      method: "POST",
                      body: formData
                    });

                    console.log("Response status:", response.status);
                    const data = await response.json();
                    console.log("Response data:", data);

                    if (data.success) {
                      setResult("Form Submitted Successfully! Check your email inbox (and spam folder).");
                      e.target.reset();
                      setTimeout(() => setResult(""), 8000);
                    } else {
                      // Show detailed error message from API
                      const errorMsg = data.message || "Error submitting form. Please try again.";
                      setResult(`Error: ${errorMsg}`);
                      console.error("Form submission error:", data);
                    }
                  } catch (error) {
                    console.error("Network error:", error);
                    setResult(`Network Error: ${error.message}. Please check your internet connection and try again.`);
                  } finally {
                    setIsSubmitting(false);
                  }
                }}
                className="grid grid-cols-1 gap-4"
              >
                {/* Hidden field for Web3Forms spam protection */}
                <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
                
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1" htmlFor="name">Name</label>
                  <input id="name" name="name" type="text" required className="w-full input border border-navy-200 focus:border-primary-500 focus:ring-0 rounded-lg px-4 py-3 placeholder-navy-400 bg-white" placeholder="Your name" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1" htmlFor="email">Email</label>
                    <input id="email" name="email" type="email" required className="w-full input border border-navy-200 focus:border-primary-500 focus:ring-0 rounded-lg px-4 py-3 placeholder-navy-400 bg-white" placeholder="you@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1" htmlFor="phone">Phone</label>
                    <input id="phone" name="phone" type="tel" className="w-full input border border-navy-200 focus:border-primary-500 focus:ring-0 rounded-lg px-4 py-3 placeholder-navy-400 bg-white" placeholder="Optional" />
                  </div>
                </div>
                {serviceParam && (
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1">Service Interest</label>
                    <input 
                      type="text" 
                      value={serviceParam.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} 
                      readOnly 
                      className="w-full input border border-navy-200 rounded-lg px-4 py-3 bg-gray-50 text-navy-600 cursor-not-allowed" 
                    />
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1" htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="5" required className="w-full input border border-navy-200 focus:border-primary-500 focus:ring-0 rounded-lg px-4 py-3 placeholder-navy-400 bg-white" placeholder="How can we help?" />
                </div>
                <div className="pt-2">
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="btn-primary px-6 py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </button>
                  {result && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`mt-3 text-sm font-medium ${
                        result.includes("Successfully") 
                          ? "text-green-600" 
                          : result.includes("Error") 
                          ? "text-red-600" 
                          : "text-primary-600"
                      }`}
                    >
                      {result}
                    </motion.p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
      {/* GPS/Map bar */}
      <section>
        <div className="w-full">
          <iframe
            title="Our Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14009.285914032218!2d77.34689940245548!3d28.62012561074058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5456ef36d9f%3A0x3b7191b1286136c8!2sSector%2062%2C%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1742386071681!5m2!1sen!2sin"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
      <Footer region={localStorage.getItem('visuplan-region') || 'australia'} />
    </motion.div>
  );
};

export default ContactPage;


