import React from 'react';
import { ArrowRight, Shield, Calculator, FileCheck, TrendingUp, Building, BarChart3 } from 'lucide-react';

interface HeroProps {
  scrollToSection: (section: string) => void;
}

const Hero: React.FC<HeroProps> = ({ scrollToSection }) => {
  const services = [
    { icon: Shield, name: 'Assurance', desc: 'Audit & Compliance' },
    { icon: Calculator, name: 'Taxation', desc: 'Tax Advisory & Planning' },
    { icon: FileCheck, name: 'Compliance', desc: 'Regulatory Support' },
    { icon: TrendingUp, name: 'Transaction Advisory', desc: 'M&A & Valuations' },
    { icon: Building, name: 'Business Support', desc: 'Strategic Consulting' },
    { icon: BarChart3, name: 'Market Intelligence', desc: 'Research & Analysis' }
  ];

  return (
    <section className="relative bg-gradient-to-br from-blue-50 to-slate-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Main Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Your Trusted Partner in 
              <span className="text-blue-700"> Financial Excellence</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Arthaneethi delivers comprehensive financial advisory services with deep expertise, 
              strategic insights, and unwavering commitment to your business success.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-blue-700 text-white px-8 py-4 rounded-lg hover:bg-blue-800 transition-all duration-200 font-medium text-lg flex items-center justify-center group"
              >
                Book a Consultation
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="border-2 border-blue-700 text-blue-700 px-8 py-4 rounded-lg hover:bg-blue-700 hover:text-white transition-all duration-200 font-medium text-lg"
              >
                Explore Services
              </button>
            </div>

            <div className="flex items-center justify-center lg:justify-start space-x-8 text-sm text-slate-500">
              <div className="text-center">
                <div className="font-bold text-2xl text-slate-900">500+</div>
                <div>Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-2xl text-slate-900">15+</div>
                <div>Years Experience</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-2xl text-slate-900">99%</div>
                <div>Client Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Right Column - Services Grid */}
          <div className="grid grid-cols-2 gap-4">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 group cursor-pointer"
                  onClick={() => scrollToSection('services')}
                >
                  <div className="text-blue-700 mb-4 group-hover:scale-110 transition-transform duration-200">
                    <Icon size={32} />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">{service.name}</h3>
                  <p className="text-sm text-slate-600">{service.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;