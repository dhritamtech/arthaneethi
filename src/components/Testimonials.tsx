import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Meera Reddy',
      company: 'RedTech Solutions',
      position: 'CEO',
      content: 'Arthaneethi transformed our financial management approach. Their expert guidance in taxation and compliance has saved us significant time and resources while ensuring we stay ahead of regulatory requirements.',
      rating: 5,
      service: 'Taxation & Compliance'
    },
    {
      name: 'Vikram Singh',
      company: 'Singh Enterprises',
      position: 'Managing Director',
      content: 'The transaction advisory team at Arthaneethi was instrumental in our successful merger. Their attention to detail and strategic insights ensured a smooth process and optimal outcomes.',
      rating: 5,
      service: 'Transaction Advisory'
    },
    {
      name: 'Dr. Anjali Krishnan',
      company: 'KrishMed Healthcare',
      position: 'Founder',
      content: 'From startup advisory to ongoing business support, Arthaneethi has been our trusted partner. Their comprehensive approach and personalized service have been invaluable to our growth journey.',
      rating: 5,
      service: 'Business Advisory'
    },
    {
      name: 'Rohit Agarwal',
      company: 'Agarwal Industries',
      position: 'CFO',
      content: 'The audit and assurance services provided by Arthaneethi are exceptional. Their thorough approach and clear communication have significantly improved our internal controls and stakeholder confidence.',
      rating: 5,
      service: 'Assurance Services'
    },
    {
      name: 'Sanjay Gupta',
      company: 'Individual Client',
      position: 'Entrepreneur',
      content: 'As an NRI, managing taxation was complex until I found Arthaneethi. Their expertise in NRI taxation and proactive planning have given me peace of mind and significant tax savings.',
      rating: 5,
      service: 'NRI Taxation'
    },
    {
      name: 'Lakshmi Nair',
      company: 'Nair Exports',
      position: 'Director',
      content: 'The market intelligence reports from Arthaneethi have been crucial for our expansion strategy. Their insights into industry trends and market opportunities have guided our investment decisions effectively.',
      rating: 5,
      service: 'Market Intelligence'
    }
  ];

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        size={16}
        className={index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
      />
    ));
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Client Success Stories
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Discover how our expertise and dedication have helped clients achieve their financial goals 
            and overcome complex challenges across various industries.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-200 border border-slate-200"
            >
              {/* Quote Icon */}
              <div className="text-blue-700 mb-4">
                <Quote size={24} />
              </div>
              
              {/* Content */}
              <p className="text-slate-700 leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>
              
              {/* Rating */}
              <div className="flex items-center mb-4">
                {renderStars(testimonial.rating)}
              </div>
              
              {/* Client Info */}
              <div className="border-t border-slate-200 pt-4">
                <h4 className="font-semibold text-slate-900">{testimonial.name}</h4>
                <p className="text-blue-700 text-sm font-medium">{testimonial.position}</p>
                <p className="text-slate-600 text-sm">{testimonial.company}</p>
                <div className="mt-2">
                  <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                    {testimonial.service}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 bg-gradient-to-r from-blue-700 to-slate-700 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-6">Trusted by Businesses Across Industries</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-bold">99%</div>
              <div className="text-blue-200">Client Retention Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold">500+</div>
              <div className="text-blue-200">Satisfied Clients</div>
            </div>
            <div>
              <div className="text-3xl font-bold">15+</div>
              <div className="text-blue-200">Years of Excellence</div>
            </div>
            <div>
              <div className="text-3xl font-bold">25+</div>
              <div className="text-blue-200">Expert Professionals</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;