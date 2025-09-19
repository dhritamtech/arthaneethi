import React from 'react';
import { Phone, Mail, MapPin, Linkedin, Twitter, Facebook, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    'Home',
    'About Us',
    'Services',
    'Testimonials',
    'Contact',
    'Privacy Policy',
    'Terms of Service'
  ];

  const services = [
    'Assurance Services',
    'Taxation',
    'Compliance',
    'Transaction Advisory',
    'Business Advisory',
    'Market Intelligence'
  ];

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <h3 className="text-2xl font-bold text-white">Arthaneethi</h3>
            </div>
            <p className="text-slate-300 mb-6 leading-relaxed">
              Your trusted partner in financial excellence. Providing comprehensive advisory services 
              with integrity, expertise, and dedication to your success.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-slate-800 p-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="bg-slate-800 p-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="bg-slate-800 p-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-slate-300 hover:text-blue-400 transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#"
                    className="text-slate-300 hover:text-blue-400 transition-colors duration-200"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Get in Touch</h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <Phone size={18} className="text-blue-400 mr-3 mt-1" />
                <div>
                  <p className="text-slate-300">+91 94480 69831‬</p>
                  <p className="text-slate-300"></p>
                </div>
              </div>
              <div className="flex items-start">
                <Mail size={18} className="text-blue-400 mr-3 mt-1" />
                <div>
                  <p className="text-slate-300">info@arthaneethi.in</p>
                  <p className="text-slate-300">info@arthaneethi.com</p>
                </div>
              </div>
              <div className="flex items-start">
                <MapPin size={18} className="text-blue-400 mr-3 mt-1" />
                <div>
                  <p className="text-slate-300">
                    123 Business District<br />
                    Financial Center, Mumbai 400001<br />
                    Maharashtra, India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-slate-400 text-sm mb-4 md:mb-0">
              © 2024 Arthaneethi Financial Advisory. All rights reserved.
            </div>
            <div className="flex items-center space-x-6">
              <a
                href="#"
                className="text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm"
              >
                Terms of Service
              </a>
              <button
                onClick={scrollToTop}
                className="bg-blue-700 p-2 rounded-lg hover:bg-blue-800 transition-colors duration-200"
              >
                <ArrowUp size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;