import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Box, 
  Layers, 
  RefreshCw, 
  Cpu, 
  GitMerge, 
  ShieldCheck, 
  ArrowRight,
  CheckSquare,
  Grid
} from 'lucide-react';

const Mosa = () => {

  // MOSA Services
  const mosaServices = [
    {
      title: "Modular Architecture Design",
      desc: "Breaking down monolithic systems into interchangeable modules. We design architectures that allow rapid upgrades without breaking the whole system.",
      icon: <Box size={32} />
    },
    {
      title: "Open Standards Integration",
      desc: " implementing open interfaces and standards to ensure your software can talk to any third-party system or hardware seamlessly.",
      icon: <GitMerge size={32} />
    },
    {
      title: "Legacy Modernization",
      desc: "Migrating old, rigid software systems to a MOSA-compliant framework, reducing vendor lock-in and long-term maintenance costs.",
      icon: <RefreshCw size={32} />
    },
    {
      title: "Interoperability Solutions",
      desc: "Ensuring different components from different vendors work together perfectly, creating a unified ecosystem for your enterprise.",
      icon: <Layers size={32} />
    },
    {
      title: "System Lifecycle Support",
      desc: "Long-term support strategies that leverage modularity to speed up technology refreshes and reduce obsolescence risks.",
      icon: <Cpu size={32} />
    },
    {
      title: "Compliance & Security",
      desc: "Building systems that meet strict industry standards for openness and security, ensuring you are audit-ready.",
      icon: <ShieldCheck size={32} />
    }
  ];

  return (
    <div className="font-sans">
      
      {/* --- 1. HERO SECTION --- */}
      <div className="relative bg-[#1e293b] text-white py-24 overflow-hidden">
        {/* Blueprint Grid Background */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] opacity-10"></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl opacity-50"></div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-white/5 rounded-lg mb-6 border border-white/10 animate-fade-in-up">
            <Grid className="text-orange-500 mr-2" size={20} />
            <span className="text-sm font-semibold text-gray-300">Modular Open Systems Approach</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            MOSA <span className="text-orange-500">Implementation</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            Future-proof your technology. Reduce vendor lock-in and accelerate innovation with open, modular architectures.
          </p>
          
          {/* Breadcrumb */}
          <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider bg-black/30 px-6 py-2 rounded-full border border-white/10">
            <Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
            <span className="text-gray-600">/</span>
            <Link to="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link>
            <span className="text-gray-600">/</span>
            <span className="text-orange-500">MOSA</span>
          </div>
        </div>
      </div>

      {/* --- 2. WHAT IS MOSA? --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image/Graphic Side */}
          <div className="w-full lg:w-1/2">
            <div className="relative p-8 bg-gray-50 rounded-2xl border border-gray-200">
              {/* Abstract Representation of Modules */}
              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500 flex flex-col items-center">
                    <Box className="text-blue-500 mb-2" />
                    <span className="font-bold text-gray-700">Module A</span>
                 </div>
                 <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-orange-500 flex flex-col items-center">
                    <Box className="text-orange-500 mb-2" />
                    <span className="font-bold text-gray-700">Module B</span>
                 </div>
                 <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500 flex flex-col items-center">
                    <Box className="text-green-500 mb-2" />
                    <span className="font-bold text-gray-700">Module C</span>
                 </div>
                 <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500 flex flex-col items-center">
                    <Box className="text-purple-500 mb-2" />
                    <span className="font-bold text-gray-700">Module D</span>
                 </div>
              </div>
              <div className="mt-6 text-center">
                 <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Common Standard Interface</p>
                 <div className="h-2 w-full bg-gray-300 rounded-full mt-2"></div>
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Break Free from <br />
              <span className="text-orange-500">Vendor Lock-in</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              The <strong>Modular Open Systems Approach (MOSA)</strong> is a technical and business strategy for designing affordable and adaptable systems. By using open standards, we ensure that your software isn't tied to a single vendor.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              At <strong>7SCRIPT TECHNOLOGIES</strong>, we help enterprises transition from rigid, monolithic legacy systems to flexible, component-based architectures. This allows you to upgrade specific parts of your system without rewriting everything.
            </p>
            
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckSquare className="text-orange-500 mt-1" size={20} />
                <div>
                  <h4 className="font-bold text-gray-800">Rapid Innovation</h4>
                  <p className="text-sm text-gray-500">Deploy new features faster by updating individual modules.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckSquare className="text-orange-500 mt-1" size={20} />
                <div>
                  <h4 className="font-bold text-gray-800">Cost Reduction</h4>
                  <p className="text-sm text-gray-500">Competitive procurement of modules reduces total cost of ownership.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* --- 3. SERVICES GRID --- */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Our MOSA <span className="text-orange-500">Solutions</span>
            </h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Strategic architecture services for scalable and adaptable enterprises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mosaServices.map((service, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-transparent hover:border-orange-500 group"
              >
                <div className="w-16 h-16 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
                <Link to="/contact" className="inline-flex items-center text-orange-600 font-bold text-sm hover:gap-2 transition-all">
                  Consult Experts <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. CORE PILLARS STRIP --- */}
      <section className="py-16 bg-[#1e293b] text-white border-t border-gray-700">
        <div className="container mx-auto px-4 text-center">
          <p className="text-orange-500 font-bold uppercase tracking-widest mb-10 text-sm">Core Pillars of MOSA</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
             <div className="flex flex-col items-center gap-2">
               <span className="text-4xl font-bold">01</span>
               <span className="text-gray-400">Modularity</span>
             </div>
             <div className="flex flex-col items-center gap-2">
               <span className="text-4xl font-bold">02</span>
               <span className="text-gray-400">Open Standards</span>
             </div>
             <div className="flex flex-col items-center gap-2">
               <span className="text-4xl font-bold">03</span>
               <span className="text-gray-400">Interoperability</span>
             </div>
             <div className="flex flex-col items-center gap-2">
               <span className="text-4xl font-bold">04</span>
               <span className="text-gray-400">Portability</span>
             </div>
          </div>
        </div>
      </section>

      {/* --- 5. CTA SECTION --- */}
      <section className="py-20 bg-white text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/10 rounded-full blur-3xl"></div>
        <div className="container mx-auto px-4 relative z-10">
          <Layers className="mx-auto text-orange-500 mb-6" size={48} />
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
            Future-Proof Your Architecture
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-10 text-lg">
            Don't let outdated systems hold you back. Adopt a Modular Open Systems Approach with 7SCRIPT.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg shadow-lg transition-transform hover:-translate-y-1">
              Start Transformation
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Mosa;