import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Bug, 
  Search, 
  Smartphone, 
  Code, 
  Activity, 
  ArrowRight, 
  CheckCircle,
  Lock,
  FileCode
} from 'lucide-react';

import img from "../assets/services/img7.avif";

const Testing = () => {

  // Services based on your "What We Offer" image + Standard QA services
  const testingServices = [
    {
      title: "Web App Penetration Testing",
      desc: "We simulate cyber-attacks on your web application to identify security loopholes before hackers do. Stay secure against SQLi, XSS, and more.",
      icon: <ShieldCheck size={32} />
    },
    {
      title: "Vulnerability Assessment",
      desc: "A comprehensive scan of your IT infrastructure to find weak spots. We provide a detailed report with remediation steps to fix risks.",
      icon: <Search size={32} />
    },
    {
      title: "Source Code Security Audit",
      desc: "Our experts analyze your raw source code to find logical errors, security flaws, and performance bottlenecks hidden deep in the logic.",
      icon: <FileCode size={32} />
    },
    {
      title: "Mobile Application Testing",
      desc: "Ensuring your Android and iOS apps work flawlessly across different devices, screen sizes, and operating system versions.",
      icon: <Smartphone size={32} />
    },
    {
      title: "Automated Testing",
      desc: "Speed up your release cycle with automated test scripts using Selenium and Appium. Perfect for regression testing and large projects.",
      icon: <Code size={32} />
    },
    {
      title: "Performance & Load Testing",
      desc: "We push your application to its limits to see how it handles high traffic. Ensure your site doesn't crash during sale events.",
      icon: <Activity size={32} />
    }
  ];

  const tools = ["Selenium", "Appium", "JMeter", "Postman", "Burp Suite", "SonarQube"];

  return (
    <div className="font-sans">
      
      {/* --- 1. HERO SECTION --- */}
      <div className="relative bg-gray-900 text-white py-24 overflow-hidden">
        {/* Matrix/Code Rain Background Effect */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-mamba.png')] opacity-30"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-600/10 rounded-full blur-3xl opacity-50"></div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-white/5 rounded-full mb-6 backdrop-blur-sm border border-white/10 animate-pulse">
            <Bug className="text-orange-500 mr-2" size={20} />
            <span className="text-sm font-semibold text-gray-300">Zero Bug Policy</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            QA & Software <span className="text-orange-500">Testing</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            Don't let bugs ruin your reputation. We ensure your software is secure, fast, and glitch-free.
          </p>
          
          {/* Breadcrumb */}
          <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider bg-black/40 px-6 py-2 rounded-full border border-white/10">
            <Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
            <span className="text-gray-600">/</span>
            <Link to="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link>
            <span className="text-gray-600">/</span>
            <span className="text-orange-500">Testing</span>
          </div>
        </div>
      </div>

      {/* --- 2. INTRO SECTION --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <span className="text-orange-500 font-bold uppercase tracking-wider text-sm">Quality First Approach</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-6">
              Deliver Flawless <br />
              <span className="text-orange-500">Digital Experiences</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              A single bug can cost you thousands of customers. At <strong>7SCRIPT TECHNOLOGIES</strong>, we believe that testing is not just a phase; it's a culture. Our QA engineers work alongside developers to identify issues early in the lifecycle.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              We specialize in <strong>Security Testing</strong> and <strong>Performance Optimization</strong>. Whether it's protecting user data from hackers or ensuring your app loads in under 2 seconds, we've got you covered.
            </p>
            
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="bg-green-100 p-1 rounded-full text-green-600 mt-1"><CheckCircle size={16} /></div>
                <span className="text-gray-700 font-medium">Detailed Bug Reports & Analytics</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-green-100 p-1 rounded-full text-green-600 mt-1"><CheckCircle size={16} /></div>
                <span className="text-gray-700 font-medium">Certified ISTQB Testers</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-green-100 p-1 rounded-full text-green-600 mt-1"><CheckCircle size={16} /></div>
                <span className="text-gray-700 font-medium">Cross-Device & Browser Compatibility</span>
              </li>
            </ul>
          </div>

          {/* Image Side */}
          <div className="w-full lg:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group border border-gray-100">
               {/* Decorative Elements */}
               <div className="absolute top-4 right-4 z-20">
                 <ShieldCheck className="text-green-500 w-12 h-12" />
               </div>
              <img 
                src={img}
                alt="Cyber Security Analysis" 
                className="w-full h-[450px] object-cover filter brightness-90 group-hover:brightness-100 transition-all duration-500"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border-l-4 border-orange-500">
                <div className="flex items-center gap-3">
                   <Lock className="text-orange-600" />
                   <div>
                     <p className="font-bold text-gray-800">100% Secure Code</p>
                     <p className="text-xs text-gray-500">We adhere to OWASP Top 10 Standards</p>
                   </div>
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
              Our Testing <span className="text-orange-500">Scope</span>
            </h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Comprehensive testing solutions to ensure your product is market-ready.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testingServices.map((service, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-b-4 border-transparent hover:border-orange-500 group"
              >
                <div className="w-16 h-16 bg-orange-50 rounded-lg flex items-center justify-center text-orange-600 mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
                <Link to="/contact" className="inline-flex items-center text-orange-600 font-bold text-sm hover:gap-2 transition-all">
                  Request Audit <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. TOOLS WE USE --- */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-500 font-bold uppercase tracking-widest mb-8 text-xs">Testing Tools We Use</p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12">
            {tools.map((tool, index) => (
              <span key={index} className="px-6 py-2 bg-gray-50 rounded-full text-gray-600 font-semibold border border-gray-200 hover:border-orange-500 hover:text-orange-500 transition-colors cursor-default">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* --- 5. CTA SECTION --- */}
      <section className="py-20 bg-gray-900 text-white text-center relative overflow-hidden">
        {/* Radar/Scan Effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-orange-500/20 rounded-full animate-ping-slow"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-orange-500/40 rounded-full"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="inline-block p-4 rounded-full bg-white/5 mb-6">
            <ShieldCheck className="text-green-500" size={40} />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Is Your Website Secure?
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg">
            Don't wait for a data breach. Get a complete security audit and vulnerability assessment report today.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg shadow-lg shadow-orange-600/30 transition-transform hover:-translate-y-1">
              Get Free Security Scan
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Testing;