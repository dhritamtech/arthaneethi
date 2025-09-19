import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      position: 'CEO',
      content: 'Arthaneethi transformed our financial management approach. Their expert guidance in taxation and compliance has saved us significant time and resources while ensuring we stay ahead of regulatory requirements.',
      rating: 5,
      service: 'Taxation & Compliance'
    },
    {
      position: 'Managing Director',
      content: 'The transaction advisory team at Arthaneethi was instrumental in our successful merger. Their attention to detail and strategic insights ensured a smooth process and optimal outcomes.',
      rating: 5,
      service: 'Transaction Advisory'
    },
    {
      position: 'Founder',
      content: 'From startup advisory to ongoing business support, Arthaneethi has been our trusted partner. Their comprehensive approach and personalized service have been invaluable to our growth journey.',
      rating: 5,
      service: 'Business Advisory'
    },
    {
      position: 'CFO',
      content: 'The audit and assurance services provided by Arthaneethi are exceptional. Their thorough approach and clear communication have significantly improved our internal controls and stakeholder confidence.',
      rating: 5,
      service: 'Assurance Services'
    },
    {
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
    <span></span>
  );
};

export default Testimonials;