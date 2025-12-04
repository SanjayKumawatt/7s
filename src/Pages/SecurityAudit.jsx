import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldAlert, 
  FileSearch, 
  Lock, 
  Server, 
  Eye, 
  FileCheck, 
  ArrowRight,
  CheckCircle,
  AlertTriangle,
  Siren
} from 'lucide-react';

import img from "../assets/services/img8.avif";

const SecurityAudit = () => {

  // Security Specific Services
  const auditServices = [
    {
      title: "Comprehensive Code Audit",
      desc: "We dive deep into your source code to find logical errors, hardcoded credentials, and vulnerabilities that automated tools miss.",
      icon: <FileSearch size={32} />
    },
    {
      title: "VAPT (Penetration Testing)",
      desc: "Simulated cyber-attacks on your web and mobile apps to identify weak entry points before malicious hackers exploit them.",
      icon: <Siren size={32} />
    },
    {
      title: "Server & Infrastructure Audit",
      desc: "Reviewing your AWS/Cloud configurations, firewall rules, and server permissions to ensure a hardened infrastructure.",
      icon: <Server size={32} />
    },
    {
      title: "Compliance & Standards",
      desc: "Ensuring your application adheres to global security standards like OWASP Top 10, GDPR, and ISO 27001 recommendations.",
      icon: <FileCheck size={32} />
    },
    {
      title: "Third-Party Dependency Check",
      desc: "Analyzing external libraries and APIs used in your project to ensure they don't introduce hidden security risks.",
      icon: <AlertTriangle size={32} />
    },
    {
      title: "Database Security Review",
      desc: "Checking for SQL injection risks, encryption standards, and access controls to protect your sensitive user data.",
      icon: <Lock size={32} />
    }
  ];

  return (
    <div className="font-sans">
      
      {/* --- 1. HERO SECTION (Security Theme) --- */}
      <div className="relative bg-[#0a0a0a] text-white py-24 overflow-hidden">
        {/* Radar / Grid Effect */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-40"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-green-500/10 rounded-full animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-orange-500/10 rounded-full"></div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-red-900/20 rounded-full mb-6 border border-red-500/30 animate-pulse">
            <ShieldAlert className="text-red-500 mr-2" size={20} />
            <span className="text-sm font-semibold text-red-200">Secure Your Assets Now</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Application Audit & <span className="text-orange-500">Security</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            Identify vulnerabilities before they become disasters. We provide end-to-end security audits for web and mobile applications.
          </p>
          
          {/* Breadcrumb */}
          <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider bg-white/5 px-6 py-2 rounded-full border border-white/10">
            <Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
            <span className="text-gray-600">/</span>
            <Link to="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link>
            <span className="text-gray-600">/</span>
            <span className="text-orange-500">Security Audit</span>
          </div>
        </div>
      </div>

      {/* --- 2. INTRO / IMPORTANCE SECTION --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <span className="text-orange-500 font-bold uppercase tracking-wider text-sm">Why Audit Matters?</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-6">
              Is Your Application <br />
              <span className="text-orange-500">Truly Secure?</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              A single vulnerability can lead to data theft, financial loss, and permanent damage to your brand reputation. At <strong>7SCRIPT TECHNOLOGIES</strong>, we don't just run automated scanners; we perform manual, in-depth audits to find logic flaws that software misses.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Whether you are launching a new product or maintaining a legacy system, our <strong>Security Audit</strong> ensures that your code is clean, your servers are hardened, and your user data is encrypted.
            </p>
            
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg mb-6">
               <p className="font-bold text-red-700">Did you know?</p>
               <p className="text-sm text-red-600">Over 70% of websites have vulnerabilities that could lead to data theft. Don't be a statistic.</p>
            </div>

            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <CheckCircle className="text-green-500" size={20} />
                <span className="text-gray-700 font-medium">Detailed Remediation Report</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="text-green-500" size={20} />
                <span className="text-gray-700 font-medium">OWASP Top 10 Coverage</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="text-green-500" size={20} />
                <span className="text-gray-700 font-medium">Post-Fix Re-Verification</span>
              </li>
            </ul>
          </div>

          {/* Image Side */}
          <div className="w-full lg:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group border border-gray-200">
               {/* Overlay with Lock Icon */}
               <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-all duration-500">
                  <div className="bg-white/10 backdrop-blur-md p-6 rounded-full border border-white/20 animate-pulse">
                    <Lock size={64} className="text-orange-500" />
                  </div>
               </div>
              <img 
                src={img}
                alt="Secure Code Audit" 
                className="w-full h-[450px] object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      {/* --- 3. AUDIT SERVICES GRID --- */}
      <section className="py-20 bg-gray-900 text-gray-100">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              What We <span className="text-orange-500">Audit</span>
            </h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              A 360-degree security assessment of your digital ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {auditServices.map((service, index) => (
              <div 
                key={index} 
                className="bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-orange-500/20 transition-all duration-300 hover:-translate-y-2 border border-gray-700 hover:border-orange-500 group"
              >
                <div className="w-16 h-16 bg-gray-900 rounded-lg flex items-center justify-center text-orange-500 mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300 border border-gray-700">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
                <Link to="/contact" className="inline-flex items-center text-orange-400 font-bold text-sm hover:gap-2 transition-all">
                  Get Audited <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. THE PROCESS --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8 text-center">
           <span className="text-orange-500 font-bold uppercase tracking-wider text-sm">How We Work</span>
           <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-12">
              Our Audit <span className="text-orange-500">Process</span>
           </h2>

           <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
              {/* Connecting Line (Desktop) */}
              <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-gray-100 -z-10"></div>

              {[
                { step: "01", title: "Information Gathering", desc: "Understanding your architecture & tech stack." },
                { step: "02", title: "Threat Modeling", desc: "Identifying potential attack vectors & risks." },
                { step: "03", title: "Exploitation (Testing)", desc: "Simulated attacks to test defenses." },
                { step: "04", title: "Reporting & Fixes", desc: "Detailed report with patch assistance." }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center bg-white p-4">
                  <div className="w-24 h-24 bg-white border-4 border-orange-100 rounded-full flex items-center justify-center text-2xl font-bold text-orange-500 shadow-sm mb-4">
                    {item.step}
                  </div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h4>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* --- 5. CTA SECTION --- */}
      <section className="py-20 bg-gradient-to-r from-red-900 to-[#0a0a0a] text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="inline-block p-4 rounded-full bg-white/10 mb-6 border border-white/20">
            <Eye className="text-white" size={40} />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Find Vulnerabilities Before Hackers Do
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg">
            Secure your application code and infrastructure today. Get a confidential audit quote.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg shadow-lg shadow-orange-600/30 transition-transform hover:-translate-y-1 flex items-center gap-2">
              <ShieldAlert size={20} /> Request Security Audit
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default SecurityAudit;