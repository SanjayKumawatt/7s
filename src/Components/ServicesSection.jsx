import React from 'react';
import { Palette, Code, ShieldCheck, Smartphone, Server, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServicesSection = () => {
  
  // Data Array (Digital Marketing hata diya hai)
  const services = [
    {
      id: 1,
      title: "Designing",
      icon: <Palette size={32} />,
      items: ["Logo Design", "Print Media", "Corporate Branding", "Advertising"],
      link: "/services/visual-designing"
    },
    {
      id: 2,
      title: "Development",
      icon: <Code size={32} />,
      items: ["Website Designing", "E-commerce Solution", "Web App Development", "Custom Software", "ERP, CRM Development"],
      link: "/services/development"
    },
    {
      id: 3,
      title: "Testing",
      icon: <ShieldCheck size={32} />,
      items: ["Web App Penetration", "Vulnerability Assessment", "Source Code Audit", "Mobile App Testing"],
      link: "/services/testing"
    },
    {
      id: 4,
      title: "Mobile Applications",
      icon: <Smartphone size={32} />,
      items: ["Location Base Services", "Mobile Search", "iPhone Application", "Android Applications"],
      link: "/services/mobile-app"
    },
    {
      id: 5,
      title: "Web Hosting",
      icon: <Server size={32} />,
      items: ["Domain Registration", "Web Hosting", "Dedicated IP", "SSL Certification"],
      link: "/services/web-hosting"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 uppercase tracking-wide">
            What We <span className="text-orange-500">Offer</span>
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="group relative bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-b-4 border-orange-200"
            >
              {/* --- NORMAL STATE CONTENT --- */}
              <div className="p-8 flex flex-col items-center text-center h-full transition-opacity duration-300 group-hover:opacity-10">
                
                {/* Icon Circle */}
                <div className="w-20 h-20 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  {service.title}
                </h3>

                {/* List Items */}
                <ul className="space-y-2 mb-6">
                  {service.items.map((item, index) => (
                    <li key={index} className="text-sm text-gray-600 font-medium">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* --- HOVER OVERLAY (ORANGE SLIDE) --- */}
              <div className="absolute inset-0 bg-orange-500 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out flex flex-col items-center justify-center z-10">
                <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-orange-100 mb-6 text-sm">Explore our solutions</p>
                
                <Link 
                  to={service.link}
                  className="px-8 py-3 bg-white text-orange-600 font-bold rounded-full shadow-md hover:bg-gray-100 transition-colors flex items-center gap-2"
                >
                  More Info <ArrowRight size={18} />
                </Link>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;