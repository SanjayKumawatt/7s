import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Server, 
  Globe, 
  Lock, 
  ShieldCheck, 
  Cloud, 
  Mail, 
  Check, 
  ArrowRight,
  Database,
  Zap
} from 'lucide-react';

import img from "../assets/services/img5.avif";

const WebHosting = () => {

  // Services based on your "What We Offer" image
  const hostingServices = [
    {
      title: "Domain Registration",
      desc: "Find and register the perfect domain name for your brand. We offer .com, .in, .net, and hundreds of other extensions at competitive rates.",
      icon: <Globe size={32} />
    },
    {
      title: "Shared Web Hosting",
      desc: "Affordable and reliable hosting for small businesses and personal blogs. Comes with cPanel, one-click installs, and 99.9% uptime.",
      icon: <Server size={32} />
    },
    {
      title: "SSL Certification",
      desc: "Secure your website and boost your Google rankings with our SSL certificates. Protect sensitive customer data with 256-bit encryption.",
      icon: <Lock size={32} />
    },
    {
      title: "Dedicated IP",
      desc: "Get a unique IP address for your website. Essential for high-traffic sites, email reputation, and specific SSL requirements.",
      icon: <ShieldCheck size={32} />
    },
    {
      title: "AWS Cloud Hosting",
      desc: "Scalable cloud infrastructure powered by Amazon Web Services. Perfect for high-performance apps and enterprise solutions.",
      icon: <Cloud size={32} />
    },
    {
      title: "Business Email",
      desc: "Professional email addresses (you@yourcompany.com) with spam protection, calendar integration, and mobile support.",
      icon: <Mail size={32} />
    }
  ];

  // Pricing Plans (Optional but good for Hosting pages)
  const plans = [
    {
      name: "Starter",
      price: "₹199",
      duration: "/mo",
      features: ["1 Website", "10 GB SSD Storage", "Free SSL Certificate", "5 Email Accounts", "24/7 Support"],
      recommended: false
    },
    {
      name: "Business",
      price: "₹499",
      duration: "/mo",
      features: ["5 Websites", "50 GB SSD Storage", "Free Domain & SSL", "Unlimited Emails", "Daily Backups"],
      recommended: true
    },
    {
      name: "Pro Cloud",
      price: "₹999",
      duration: "/mo",
      features: ["Unlimited Websites", "100 GB NVMe Storage", "Dedicated IP", "Priority Support", "Advanced Security"],
      recommended: false
    }
  ];

  return (
    <div className="font-sans">
      
      {/* --- 1. HERO SECTION --- */}
      <div className="relative bg-gray-900 text-white py-24 overflow-hidden">
        {/* Server Room Background Overlay */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-600/20 rounded-full blur-3xl opacity-50"></div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-white/5 rounded-full mb-6 backdrop-blur-sm border border-white/10 animate-pulse">
            <Database className="text-orange-500 mr-2" size={20} />
            <span className="text-sm font-semibold text-gray-300">99.9% Uptime Guaranteed</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Fast & Secure <span className="text-orange-500">Web Hosting</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            Give your website the home it deserves. Blazing fast speeds, rock-solid security, and 24/7 expert support.
          </p>
          
          {/* Breadcrumb */}
          <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider bg-black/40 px-6 py-2 rounded-full border border-white/10">
            <Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
            <span className="text-gray-600">/</span>
            <Link to="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link>
            <span className="text-gray-600">/</span>
            <span className="text-orange-500">Web Hosting</span>
          </div>
        </div>
      </div>

      {/* --- 2. INTRO SECTION --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side */}
          <div className="w-full lg:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <img 
                src={img} 
                alt="Server Room" 
                className="w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
                <div>
                  <div className="flex items-center gap-2 text-orange-500 font-bold mb-2">
                    <ShieldCheck size={24} />
                    <span>DDoS Protection Included</span>
                  </div>
                  
                </div>
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Power Your Business with <br />
              <span className="text-orange-500">Reliable Infrastructure</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              A slow website costs you customers. At <strong>7SCRIPT TECHNOLOGIES</strong>, we provide high-performance hosting solutions optimized for speed and reliability. Whether you are launching a personal blog or a high-traffic e-commerce store, we have the right plan for you.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              We use top-tier data centers with redundant power and cooling to ensure your website stays online, no matter what. Plus, our <strong>AWS Partnership</strong> allows us to offer scalable cloud solutions for enterprise needs.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1">
                 <div className="flex items-center gap-2 font-bold text-gray-800">
                   <Zap className="text-orange-500" size={20} /> NVMe SSD Storage
                 </div>
                 <p className="text-xs text-gray-500 pl-7">10x faster than traditional HDD</p>
              </div>
              <div className="flex flex-col gap-1">
                 <div className="flex items-center gap-2 font-bold text-gray-800">
                   <Lock className="text-orange-500" size={20} /> Free SSL Certificate
                 </div>
                 <p className="text-xs text-gray-500 pl-7">Secure your site instantly</p>
              </div>
              <div className="flex flex-col gap-1">
                 <div className="flex items-center gap-2 font-bold text-gray-800">
                   <Server className="text-orange-500" size={20} /> cPanel Access
                 </div>
                 <p className="text-xs text-gray-500 pl-7">Easy management dashboard</p>
              </div>
              <div className="flex flex-col gap-1">
                 <div className="flex items-center gap-2 font-bold text-gray-800">
                   <Database className="text-orange-500" size={20} /> Daily Backups
                 </div>
                 <p className="text-xs text-gray-500 pl-7">Never lose your data</p>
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
              Hosting <span className="text-orange-500">Services</span>
            </h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Everything you need to get your website online and keep it running smoothly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hostingServices.map((service, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-transparent hover:border-orange-500 group"
              >
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-700 mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
                <Link to="/contact" className="inline-flex items-center text-orange-600 font-bold text-sm hover:gap-2 transition-all">
                  Get Started <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. PRICING TABLE (Optional but recommended) --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8">
           <div className="text-center mb-16">
            <span className="text-orange-500 font-bold uppercase tracking-wider text-sm">Best Value</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
              Simple <span className="text-orange-500">Pricing</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <div 
                key={index} 
                className={`relative p-8 rounded-2xl border ${plan.recommended ? 'border-orange-500 shadow-2xl scale-105 z-10' : 'border-gray-200 shadow-lg'} bg-white flex flex-col`}
              >
                {plan.recommended && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-md">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold text-gray-800 text-center mb-4">{plan.name}</h3>
                <div className="text-center mb-8">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-500">{plan.duration}</span>
                </div>
                
                <ul className="space-y-4 mb-8 flex-grow">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-gray-600">
                      <Check size={18} className="text-green-500 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link 
                  to="/contact" 
                  className={`w-full py-3 rounded-lg font-bold text-center transition-colors ${plan.recommended ? 'bg-orange-600 hover:bg-orange-700 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'}`}
                >
                  Choose Plan
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 5. CTA SECTION --- */}
      <section className="py-20 bg-gray-900 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/10 rounded-full blur-3xl"></div>
        <div className="container mx-auto px-4 relative z-10">
          <Globe className="mx-auto text-orange-500 mb-6 animate-spin-slow" size={48} />
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Search Your Dream Domain
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg">
            Every great website starts with a great name. Check availability and register yours today with 7SCRIPT.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg shadow-lg transition-transform hover:-translate-y-1">
              Check Availability
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default WebHosting;