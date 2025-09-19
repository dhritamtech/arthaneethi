import React, { useState } from 'react';
import { Shield, Calculator, FileCheck, TrendingUp, Building, BarChart3, ChevronRight } from 'lucide-react';

const Services: React.FC = () => {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      icon: Shield,
      title: 'Assurance Services',
      subtitle: 'Comprehensive audit and assurance solutions',
      description: 'We provide independent verification and validation of your financial information through comprehensive audit services that ensure accuracy, compliance, and transparency.',
      offerings: [
        'Statutory Audit',
        'Tax Audit',
        'IFRS/Ind-AS Reporting',
        'Internal Controls Review',
        'Management Audit',
        'Forensic Audit'
      ],
      benefits: [
        'Enhanced credibility with stakeholders',
        'Risk identification and mitigation',
        'Regulatory compliance assurance',
        'Improved financial controls'
      ]
    },
    {
      icon: Calculator,
      title: 'Taxation',
      subtitle: 'Strategic tax planning and compliance',
      description: 'Our taxation experts provide comprehensive tax advisory services to optimize your tax position while ensuring full compliance with regulatory requirements.',
      offerings: [
        'Business Tax Advisory',
        'Tax Enquiry Support',
        'Transfer Pricing',
        'NRI Taxation',
        'Direct Tax Services',
        'GST & VAT Services'
      ],
      benefits: [
        'Tax liability optimization',
        'Compliance risk reduction',
        'Strategic tax planning',
        'Expert representation in disputes'
      ]
    },
    {
      icon: FileCheck,
      title: 'Compliance',
      subtitle: 'Regulatory and statutory compliance management',
      description: 'We ensure your business stays compliant with all regulatory requirements while streamlining your compliance processes for maximum efficiency.',
      offerings: [
        'Statutory & Regulatory Compliance',
        'Bookkeeping Services',
        'Payroll Processing',
        'GST Advisory',
        'Filing Support',
        'Compliance Calendars'
      ],
      benefits: [
        'Reduced compliance burden',
        'Timely regulatory filings',
        'Risk mitigation',
        'Process optimization'
      ]
    },
    {
      icon: TrendingUp,
      title: 'Transaction Advisory',
      subtitle: 'Strategic transaction support and valuations',
      description: 'We provide expert guidance throughout the transaction lifecycle, from initial planning to successful completion, ensuring optimal outcomes.',
      offerings: [
        'M&A Support',
        'Business Valuation',
        'Due Diligence',
        'Fund Raising',
        'Transaction Structuring',
        'Post-Transaction Integration'
      ],
      benefits: [
        'Maximized transaction value',
        'Risk assessment and mitigation',
        'Strategic deal structuring',
        'Smooth transaction execution'
      ]
    },
    {
      icon: Building,
      title: 'Business Advisory',
      subtitle: 'Strategic consulting and business support',
      description: 'Our business advisory services help you navigate complex business challenges and capitalize on growth opportunities through strategic guidance.',
      offerings: [
        'India Entry Strategy',
        'Location Studies',
        'Project Management',
        'Regulatory Approvals',
        'Startup Support',
        'Secretarial Services'
      ],
      benefits: [
        'Strategic market entry',
        'Business optimization',
        'Regulatory navigation',
        'Growth acceleration'
      ]
    },
    {
      icon: BarChart3,
      title: 'Market Intelligence',
      subtitle: 'Research, analysis, and business insights',
      description: 'We provide comprehensive market intelligence and research services to help you make informed business decisions and identify new opportunities.',
      offerings: [
        'Industry Analysis',
        'Feasibility Studies',
        'Distribution Management',
        'Socio-Economic Studies',
        'Business Delegations',
        'Investment Promotion'
      ],
      benefits: [
        'Informed decision making',
        'Market opportunity identification',
        'Competitive advantage',
        'Strategic positioning'
      ]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Comprehensive Financial Services
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            We offer a complete suite of financial advisory services designed to meet the diverse needs 
            of businesses and individuals at every stage of their journey.
          </p>
        </div>

        {/* Services Navigation */}
        <div className="flex flex-wrap justify-center mb-12 gap-2">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <button
                key={index}
                onClick={() => setActiveService(index)}
                className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  activeService === index
                    ? 'bg-blue-700 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon size={20} className="mr-2" />
                {service.title}
              </button>
            );
          })}
        </div>

        {/* Active Service Details */}
        <div className="bg-slate-50 rounded-2xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Column */}
            <div>
              <div className="flex items-center mb-6">
                {React.createElement(services[activeService].icon, {
                  size: 48,
                  className: 'text-blue-700 mr-4'
                })}
                <div>
                  <h3 className="text-3xl font-bold text-slate-900">
                    {services[activeService].title}
                  </h3>
                  <p className="text-lg text-slate-600">
                    {services[activeService].subtitle}
                  </p>
                </div>
              </div>
              
              <p className="text-slate-700 text-lg leading-relaxed mb-8">
                {services[activeService].description}
              </p>

              <div className="mb-8">
                <h4 className="text-xl font-semibold text-slate-900 mb-4">Key Benefits:</h4>
                <ul className="space-y-2">
                  {services[activeService].benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center text-slate-700">
                      <ChevronRight size={16} className="text-blue-700 mr-2" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column */}
            <div>
              <h4 className="text-xl font-semibold text-slate-900 mb-6">Service Offerings:</h4>
              <div className="grid grid-cols-1 gap-4">
                {services[activeService].offerings.map((offering, index) => (
                  <div
                    key={index}
                    className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-slate-800 font-medium">{offering}</span>
                      <ChevronRight size={16} className="text-blue-700" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <button className="w-full bg-blue-700 text-white py-4 px-6 rounded-lg hover:bg-blue-800 transition-colors duration-200 font-medium text-lg">
                  Get Expert Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;