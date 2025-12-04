import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Code, 
  Database, 
  ShoppingCart, 
  Server, 
  Settings, 
  Globe, 
  Cpu, 
  ArrowRight,
  CheckCircle,
  Laptop
} from 'lucide-react';

import img from "../assets/services/img3.avif";

const Development = () => {

  // Data based on your "What We Offer" image reference
  const services = [
    {
      title: "Web Application Development",
      desc: "We build powerful, single-page applications (SPAs) and progressive web apps (PWAs) using React, Angular, and Vue.js.",
      icon: <Globe size={32} />
    },
    {
      title: "E-Commerce Solutions",
      desc: "Custom online stores built on Shopify, Magento, or custom MERN stack solutions to maximize your sales and security.",
      icon: <ShoppingCart size={32} />
    },
    {
      title: "Custom Software Development",
      desc: "Tailor-made software to solve your unique business problems. We build exactly what you need, nothing less, nothing more.",
      icon: <Settings size={32} />
    },
    {
      title: "ERP & CRM Development",
      desc: "Streamline your business operations with custom Enterprise Resource Planning and Customer Relationship Management tools.",
      icon: <Database size={32} />
    },
    {
      title: "API Development & Integration",
      desc: "Robust RESTful and GraphQL APIs to connect your mobile apps, websites, and third-party services seamlessly.",
      icon: <Server size={32} />
    },
    {
      title: "CMS Development",
      desc: "Easy-to-manage content systems using WordPress, Strapi, or custom admin panels for non-technical users.",
      icon: <Laptop size={32} />
    }
  ];

  const technologies = [
    "React.js", "Node.js", "Python", "PHP / Laravel", "MongoDB", "MySQL", "AWS", "Docker"
  ];

  return (
    <div className="font-sans">
      
      {/* --- 1. HERO SECTION --- */}
      <div className="relative bg-gray-900 text-white py-24 overflow-hidden">
        {/* Background Binary Effect */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl opacity-50"></div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-white/5 rounded-xl mb-6 backdrop-blur-sm border border-white/10">
            <Code className="text-orange-500 mr-2" />
            <span className="text-sm font-mono text-gray-300">{'< CodeYourFuture />'}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Web & Software <span className="text-orange-500">Development</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            Building robust, scalable, and secure digital solutions that drive business growth.
          </p>
          
          {/* Breadcrumb */}
          <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider bg-black/30 px-6 py-2 rounded-full border border-white/10">
            <Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
            <span className="text-gray-600">/</span>
            <Link to="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link>
            <span className="text-gray-600">/</span>
            <span className="text-orange-500">Development</span>
          </div>
        </div>
      </div>

      {/* --- 2. INTRO SECTION --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <span className="text-orange-500 font-bold uppercase tracking-wider text-sm">Why Choose Custom Dev?</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-6">
              Engineering Solutions <br />
              <span className="text-orange-500">Built for Scale</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Off-the-shelf software often forces you to change your business processes to fit the tool. At <strong>7SCRIPT TECHNOLOGIES</strong>, we do the opposite. We build software that fits your business like a glove.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              From complex B2B portals to simple content management systems, our code is clean, documented, and built with future scalability in mind. We strictly follow the <strong>SDLC (Software Development Life Cycle)</strong> to ensure quality delivery.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="text-orange-500" size={20} />
                <span className="font-semibold text-gray-700">Agile Methodology</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="text-orange-500" size={20} />
                <span className="font-semibold text-gray-700">Clean Code Architecture</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="text-orange-500" size={20} />
                <span className="font-semibold text-gray-700">High Security Standards</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="text-orange-500" size={20} />
                <span className="font-semibold text-gray-700">Post-Launch Support</span>
              </div>
            </div>
          </div>

          {/* Image Side (Code Illustration) */}
          <div className="w-full lg:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 bg-gray-900 group">
              {/* Fake Browser Header */}
              <div className="bg-gray-800 px-4 py-3 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              {/* Code Image */}
              <div className="relative">
                <div className="absolute inset-0 bg-orange-500/10 group-hover:bg-transparent transition-colors duration-500"></div>
                <img 
                  src={img} 
                  alt="Coding Screen" 
                  className="w-full h-[400px] object-cover opacity-80"
                />
                {/* Floating Badge */}
                <div className="absolute bottom-6 right-6 bg-white text-gray-900 px-6 py-3 rounded-lg shadow-lg font-bold flex items-center gap-2 animate-bounce">
                  <Cpu size={20} className="text-orange-500" />
                  100% Bug Free
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* --- 3. SERVICES GRID --- */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Our Development <span className="text-orange-500">Services</span>
            </h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Comprehensive technical solutions covering every aspect of the modern web.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-xl shadow-lg border-b-4 border-transparent hover:border-orange-500 hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-700 mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
                <Link to="/contact" className="inline-flex items-center text-orange-600 font-semibold text-sm hover:underline">
                  Discuss Project <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. TECH STACK STRIP --- */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <p className="text-orange-500 font-bold uppercase tracking-widest mb-8 text-sm">Technologies We Master</p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
             {technologies.map((tech, index) => (
               <div key={index} className="px-6 py-3 border border-gray-700 rounded-full text-gray-300 hover:border-orange-500 hover:text-white transition-all cursor-default">
                 {tech}
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* --- 5. CTA SECTION --- */}
      <section className="py-20 bg-orange-600 text-white text-center relative">
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Have a Complex Idea?</h2>
          <p className="text-orange-100 max-w-2xl mx-auto mb-8 text-lg">
            We love challenges. Whether it's a complex database architecture or a simple business website, we are ready to code.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-white text-orange-600 font-bold rounded-lg shadow-xl hover:bg-gray-100 transition-transform hover:-translate-y-1">
              Start Development
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Development;