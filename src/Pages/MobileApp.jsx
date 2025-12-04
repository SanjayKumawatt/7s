import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Smartphone, 
  Tablet, 
  MapPin, 
  Search, 
  ShieldCheck, 
  Code, 
  Apple, 
  ArrowRight,
  Layers,
  Cpu
} from 'lucide-react';

import img from "../assets/services/img4.avif";

const MobileApp = () => {

  // Data based on your "What We Offer" reference image
  const services = [
    {
      title: "iPhone Application",
      desc: "Native iOS app development using Swift and Objective-C. We build high-performance apps strictly following Apple's Human Interface Guidelines.",
      icon: <Apple size={32} />
    },
    {
      title: "Android Applications",
      desc: "Scalable Android apps built with Kotlin and Java. We ensure your app runs smoothly across thousands of different Android devices.",
      icon: <Smartphone size={32} />
    },
    {
      title: "Cross-Platform (Flutter/React Native)",
      desc: "Save time and cost with hybrid apps that run on both iOS and Android using a single codebase without compromising performance.",
      icon: <Layers size={32} />
    },
    {
      title: "Location Based Services",
      desc: "Integration of GPS, Google Maps, and Geofencing technologies for apps like food delivery, taxi booking, and tracking systems.",
      icon: <MapPin size={32} />
    },
    {
      title: "Mobile Search (ASO)",
      desc: "App Store Optimization to ensure your application ranks high in search results, driving more organic downloads.",
      icon: <Search size={32} />
    },
    {
      title: "Mobile App Code Audit",
      desc: "We analyze your existing app's source code to find security loopholes, performance bottlenecks, and bugs.",
      icon: <ShieldCheck size={32} />
    }
  ];

  return (
    <div className="font-sans">
      
      {/* --- 1. HERO SECTION --- */}
      <div className="relative bg-gray-900 text-white py-24 overflow-hidden">
        {/* Background Particles Effect */}
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute top-10 left-10 w-64 h-64 bg-orange-600/20 rounded-full blur-3xl opacity-50"></div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-white/5 rounded-full mb-6 backdrop-blur-sm border border-white/10 animate-fade-in-up">
            <Smartphone className="text-orange-500 mr-2" size={20} />
            <span className="text-sm font-semibold text-gray-300">Mobile First Approach</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Mobile App <span className="text-orange-500">Development</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            Turn your innovative ideas into powerful, pocket-sized experiences. We build apps that users love to open.
          </p>
          
          {/* Breadcrumb */}
          <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider bg-black/40 px-6 py-2 rounded-full border border-white/10">
            <Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
            <span className="text-gray-600">/</span>
            <Link to="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link>
            <span className="text-gray-600">/</span>
            <span className="text-orange-500">Mobile Apps</span>
          </div>
        </div>
      </div>

      {/* --- 2. INTRO SECTION --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side (Phone Mockup) */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <div className="relative">
              {/* Decorative Circle */}
              <div className="absolute inset-0 bg-orange-100 rounded-full scale-90 blur-xl"></div>
              <img 
                src={img}
                alt="Mobile App UI" 
                className="relative z-10 rounded-3xl shadow-2xl border-8 border-gray-900 w-[300px] md:w-[350px]"
              />

            </div>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Create Engaging <span className="text-orange-500">Mobile Experiences</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              In today's digital age, a website is not enough. Your customers are on their phones, and <strong>7SCRIPT TECHNOLOGIES</strong> helps you reach them there. We specialize in creating user-centric mobile applications that are robust, secure, and scalable.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              From the initial concept to the final launch on the App Store and Play Store, we handle the entire lifecycle. Whether you need a complex enterprise app with **Location Based Services** or a consumer-facing app with **Social Integration**, we have the expertise.
            </p>
            
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
                <div className="bg-orange-100 p-2 rounded-full text-orange-600"><Cpu size={24} /></div>
                <div>
                  <h4 className="font-bold text-gray-800">High Performance</h4>
                  <p className="text-sm text-gray-500">Optimized code for faster load times and smooth animations.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
                <div className="bg-orange-100 p-2 rounded-full text-orange-600"><ShieldCheck size={24} /></div>
                <div>
                  <h4 className="font-bold text-gray-800">Secure Architecture</h4>
                  <p className="text-sm text-gray-500">Data encryption and secure API integration to protect users.</p>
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
              Our Mobile <span className="text-orange-500">Expertise</span>
            </h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Covering the full spectrum of mobile development technologies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-transparent hover:border-orange-500 group"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center text-gray-700 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                    {service.icon}
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity text-orange-200">
                    <Smartphone size={40} />
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
                <Link to="/contact" className="inline-flex items-center text-orange-600 font-bold text-sm hover:gap-2 transition-all">
                  Learn More <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. TECH STACK ICONS --- */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400 font-bold uppercase tracking-widest mb-10 text-xs">Powered By Latest Tech</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-80">
            {/* Using text for simplicity, replace with SVG logos if available */}
            <div className="flex flex-col items-center gap-2 group cursor-pointer">
              <span className="text-4xl group-hover:text-blue-500 transition-colors">⚛️</span>
              <span className="text-sm font-bold text-gray-600">React Native</span>
            </div>
            <div className="flex flex-col items-center gap-2 group cursor-pointer">
              <span className="text-4xl group-hover:text-blue-400 transition-colors">🐦</span>
              <span className="text-sm font-bold text-gray-600">Flutter</span>
            </div>
            <div className="flex flex-col items-center gap-2 group cursor-pointer">
              <span className="text-4xl group-hover:text-orange-500 transition-colors">☕</span>
              <span className="text-sm font-bold text-gray-600">Java/Kotlin</span>
            </div>
            <div className="flex flex-col items-center gap-2 group cursor-pointer">
              <span className="text-4xl group-hover:text-red-500 transition-colors">🍎</span>
              <span className="text-sm font-bold text-gray-600">Swift</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- 5. CTA SECTION --- */}
      <section className="py-20 bg-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-purple-600/20"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Got an App Idea?
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg">
            Let's discuss how we can bring your idea to the App Store. We sign NDA to keep your idea safe.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-full shadow-lg transition-transform hover:-translate-y-1 flex items-center gap-2">
              Get Free Consultation <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default MobileApp;