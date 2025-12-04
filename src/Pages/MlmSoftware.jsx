import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Network, 
  Users, 
  DollarSign, 
  GitGraph, 
  ShoppingBag, 
  Lock, 
  ArrowRight,
  CheckCircle,
  PieChart,
  Calculator
} from 'lucide-react';

import img from "../assets/services/img9.avif"

const MlmSoftware = () => {

  // Different MLM Plans
  const mlmPlans = [
    {
      title: "Binary Plan",
      desc: "The most popular 2-leg structure. We provide accurate pair matching, carry forward, and capping logic for seamless binary payouts.",
      icon: <GitGraph size={32} />
    },
    {
      title: "Matrix Plan",
      desc: "Fixed width and depth structure (e.g., 3x5, 5x7). Our software handles spillover and auto-filling logic efficiently.",
      icon: <GridIcon size={32} />
    },
    {
      title: "Generation / Unilevel Plan",
      desc: "Unlimited width structure perfect for product-based companies. Manage multiple generations and differential income easily.",
      icon: <Network size={32} />
    },
    {
      title: "Board / Donation Plan",
      desc: "Auto-splitting board logic. Perfect for crowdfunding or gift-based community models with transparent rotation systems.",
      icon: <Users size={32} />
    },
    {
      title: "E-Commerce Integration",
      desc: "Sell products directly through the portal. Integrated shopping cart, inventory management, and repurchase logic.",
      icon: <ShoppingBag size={32} />
    },
    {
      title: "ROI / Investment Plan",
      desc: "Daily, weekly, or monthly return calculation automation with wallet management and withdrawal requests.",
      icon: <PieChart size={32} />
    }
  ];

  return (
    <div className="font-sans">
      
      {/* --- 1. HERO SECTION --- */}
      <div className="relative bg-gray-900 text-white py-24 overflow-hidden">
        {/* Network Connections Background */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/connected.png')] opacity-10"></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-green-600/20 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-600/20 rounded-full blur-3xl opacity-50"></div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-white/5 rounded-full mb-6 border border-white/10 animate-fade-in-up">
            <DollarSign className="text-green-500 mr-2" size={20} />
            <span className="text-sm font-semibold text-gray-300">Automated Payout System</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Advanced <span className="text-orange-500">MLM Software</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            Empower your network marketing business with our secure, fast, and feature-rich MLM software solutions.
          </p>
          
          {/* Breadcrumb */}
          <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider bg-black/30 px-6 py-2 rounded-full border border-white/10">
            <Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
            <span className="text-gray-600">/</span>
            <Link to="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link>
            <span className="text-gray-600">/</span>
            <span className="text-orange-500">MLM Software</span>
          </div>
        </div>
      </div>

      {/* --- 2. INTRO SECTION --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <span className="text-orange-500 font-bold uppercase tracking-wider text-sm">Grow Your Network</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-6">
              Simplify Your <br />
              <span className="text-orange-500">Network Marketing</span> Business
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Running an MLM company requires handling thousands of transactions, complex calculations, and member data simultaneously. <strong>7SCRIPT TECHNOLOGIES</strong> provides robust software that automates everything from joining to payout.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Our software comes with a user-friendly <strong>Member Panel</strong> for distributors and a powerful <strong>Admin Panel</strong> for you to control the entire business logic, genealogy tree, and wallets.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-500" size={20} />
                <span className="font-semibold text-gray-700">Genealogy Tree View</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-500" size={20} />
                <span className="font-semibold text-gray-700">E-Wallet & Payouts</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-500" size={20} />
                <span className="font-semibold text-gray-700">SMS & Email Integration</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-500" size={20} />
                <span className="font-semibold text-gray-700">GST & TDS Reports</span>
              </div>
            </div>
          </div>

          {/* Image Side */}
          <div className="w-full lg:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 bg-gray-50 group">
               {/* Overlay Graphic for Genealogy */}
               <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                 <Network size={200} className="text-gray-900" />
               </div>
              <img 
                src={img}
                alt="Business Network" 
                className="w-full h-[450px] object-cover mix-blend-multiply"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white p-4 rounded-xl shadow-lg border-l-4 border-green-500 animate-fade-in-up">
                <div className="flex items-center gap-3">
                   <Calculator className="text-green-600" />
                   <div>
                     <p className="font-bold text-gray-800">100% Accurate Calculations</p>
                     <p className="text-xs text-gray-500">Error-free payout generation every time.</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- 3. PLANS GRID --- */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Supported <span className="text-orange-500">MLM Plans</span>
            </h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              We customize the software logic according to your unique business plan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mlmPlans.map((plan, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-transparent hover:border-green-500 group"
              >
                <div className="w-16 h-16 bg-green-50 rounded-lg flex items-center justify-center text-green-600 mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                  {plan.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{plan.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {plan.desc}
                </p>
                <Link to="/contact" className="inline-flex items-center text-orange-600 font-bold text-sm hover:gap-2 transition-all">
                  Get Demo <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. FEATURE HIGHLIGHTS STRIP --- */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-6">
                 <div className="w-12 h-12 mx-auto bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mb-4">
                   <Lock size={24} />
                 </div>
                 <h4 className="text-lg font-bold mb-2">High Security</h4>
                 <p className="text-sm text-gray-500">Protected against hacking, SQL injection, and unauthorized access.</p>
              </div>
              <div className="p-6">
                 <div className="w-12 h-12 mx-auto bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-4">
                   <Users size={24} />
                 </div>
                 <h4 className="text-lg font-bold mb-2">Unlimited Members</h4>
                 <p className="text-sm text-gray-500">Scalable database architecture to handle millions of users.</p>
              </div>
              <div className="p-6">
                 <div className="w-12 h-12 mx-auto bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
                   <DollarSign size={24} />
                 </div>
                 <h4 className="text-lg font-bold mb-2">Auto Payouts</h4>
                 <p className="text-sm text-gray-500">Integration with bank APIs for instant withdrawals.</p>
              </div>
           </div>
        </div>
      </section>

      {/* --- 5. CTA SECTION --- */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 text-white text-center relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Start Your MLM Company Today
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg">
            Don't compromise on your business logic. Get a fully customized MLM software tailored to your plan.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg shadow-lg shadow-orange-600/30 transition-transform hover:-translate-y-1">
              Request Live Demo
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

// Simple Grid Icon component for Matrix Plan
const GridIcon = ({ size }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
  </svg>
);

export default MlmSoftware;