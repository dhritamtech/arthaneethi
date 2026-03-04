import React from 'react';
import { Users, Award, Target, Heart } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: Target,
      title: 'Expertise',
      description: 'Deep industry knowledge and technical proficiency across all financial domains'
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'Unwavering commitment to ethical practices and transparent communication'
    },
    {
      icon: Users,
      title: 'Client-Centric',
      description: 'Tailored solutions that address unique challenges and business objectives'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Consistent delivery of high-quality services that exceed expectations'
    }
  ];

  const team = [
    // {
    //   name: 'Venkatesha V ',
    //   position: 'Senior Consultant',
    //   qualification: 'FCA, DISA',
    //   experience: '10+ years',
    //   expertise: 'Income Tax & Transaction Advisory'
    // },
    // {
    //   name: 'Shashank Desai',
    //   position: 'Consultant',
    //   qualification: 'ACA',
    //   experience: '8+ years',
    //   expertise: 'Startups & MSMEs'
    // },
    {},
    {
      name: 'Akshay Parashar',
      position: 'Consultant',
      experience: '8+ years',
      expertise: 'GST'
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            About Arthaneethi
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            With over 15 years of experience, we have established ourselves as a trusted financial 
            advisory firm, serving businesses and individuals with integrity, expertise, and dedication.
          </p>
        </div>

        {/* Company Story */}
        <div className="bg-white rounded-2xl p-8 lg:p-12 mb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">
                Our Journey
              </h3>
              <p className="text-slate-700 leading-relaxed mb-6">
                Founded with a vision to democratize access to high-quality Advisory services, 
                Arthaneethi has grown from a small practice to a comprehensive financial services firm. 
                Our journey has been marked by continuous learning, adaptation, and an unwavering 
                commitment to our clients' success.
              </p>
              <p className="text-slate-700 leading-relaxed mb-6">
                We believe that Advisory is not just about numbers – it's about understanding 
                your aspirations, challenges, and goals. This philosophy drives everything we do, from 
                the initial consultation to long-term strategic partnerships.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-700">500+</div>
                  <div className="text-slate-600">Satisfied Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-700">₹100Cr+</div>
                  <div className="text-slate-600">Transactions Advised</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-700">15+</div>
                  <div className="text-slate-600">Years of Excellence</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-slate-100 rounded-xl p-8 text-center">
              <div className="text-blue-700 mb-4">
                <Award size={64} className="mx-auto" />
              </div>
              <h4 className="text-xl font-semibold text-slate-900 mb-4">
                Recognized Excellence
              </h4>
              <p className="text-slate-600">
                Certified by leading professional bodies and recognized for our commitment 
                to quality and client satisfaction across all service verticals.
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-slate-900 text-center mb-12">
            Our Core Values
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200">
                    <div className="text-blue-700 mb-4">
                      <Icon size={40} className="mx-auto" />
                    </div>
                    <h4 className="text-lg font-semibold text-slate-900 mb-3">
                      {value.title}
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team */}
        <div className="bg-white rounded-2xl p-8 lg:p-12">
          <h3 className="text-3xl font-bold text-slate-900 text-center mb-12">
            Meet Our Leadership Team
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                {(index > 0) && (
                  <div className="bg-gradient-to-br from-blue-100 to-slate-100 w-32 h-32 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <Users size={48} className="text-blue-700" />
                  </div>
                )}
                <h4 className="text-xl font-semibold text-slate-900 mb-2">
                  {member.name}
                </h4>
                <p className="text-blue-700 font-medium mb-2">{member.position}</p>
                <p className="text-slate-600 text-sm mb-1">{member.qualification}</p>
                <p className="text-slate-600 text-sm mb-1">{member.experience}</p>
                <p className="text-slate-500 text-sm italic">{member.expertise}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;