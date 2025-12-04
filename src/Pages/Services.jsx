import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Palette, 
  Layout, 
  Code, 
  Smartphone, 
  Server, 
  Cloud, 
  ShieldCheck, 
  Lock, 
  Grid, 
  DollarSign, 
  ArrowRight,
  Zap
} from 'lucide-react';

const Services = () => {

  // Master List of All Services
  const allServices = [
    {
      id: 1,
      title: "Visual Designing",
      desc: "Logo design, corporate branding, and print media solutions that give your brand a unique identity.",
      icon: <Palette size={32} />,
      link: "/services/visual-designing"
    },
    {
      id: 2,
      title: "Web Design",
      desc: "Responsive, SEO-friendly, and user-centric website designs that convert visitors into customers.",
      icon: <Layout size={32} />,
      link: "/services/web-design"
    },
    {
      id: 3,
      title: "Development",
      desc: "Custom software, ERP, CRM, and web application development using the latest technologies.",
      icon: <Code size={32} />,
      link: "/services/development"
    },
    {
      id: 4,
      title: "Mobile Application",
      desc: "Native Android & iOS apps, cross-platform solutions, and mobile search optimization.",
      icon: <Smartphone size={32} />,
      link: "/services/mobile-app"
    },
    {
      id: 5,
      title: "Web Hosting",
      desc: "Secure and fast web hosting services including domain registration, SSL, and dedicated IPs.",
      icon: <Server size={32} />,
      link: "/services/web-hosting"
    },
    {
      id: 6,
      title: "AWS Hosting",
      desc: "Scalable cloud infrastructure, migration, and management as an official AWS Partner.",
      icon: <Cloud size={32} />,
      link: "/services/aws-hosting"
    },
    {
      id: 7,
      title: "Testing & QA",
      desc: "Comprehensive testing including penetration testing, vulnerability assessment, and automated QA.",
      icon: <ShieldCheck size={32} />,
      link: "/services/testing"
    },
    {
      id: 8,
      title: "Application Audit",
      desc: "Deep security audits, code reviews, and compliance checks to secure your digital assets.",
      icon: <Lock size={32} />,
      link: "/services/security-audit"
    },
    {
      id: 9,
      title: "MOSA",
      desc: "Modular Open Systems Approach implementation for flexible and interoperable enterprise architectures.",
      icon: <Grid size={32} />,
      link: "/services/mosa"
    },
    {
      id: 10,
      title: "MLM Software",
      desc: "Advanced multi-level marketing software with binary, matrix, and generation plan calculations.",
      icon: <DollarSign size={32} />,
      link: "/services/mlm-software"
    }
  ];

  return (
    <div className="font-sans">
      
      {/* --- 1. HERO SECTION --- */}
      <div className="relative bg-gray-900 text-white py-24 overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl opacity-50"></div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Our <span className="text-orange-500">Services</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            Comprehensive IT solutions designed to scale your business. From design to deployment, we handle it all.
          </p>
          
          {/* Breadcrumb */}
          <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider bg-white/5 px-6 py-2 rounded-full border border-white/10">
            <Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
            <span className="text-gray-600">/</span>
            <span className="text-orange-500">Services</span>
          </div>
        </div>
      </div>

      {/* --- 2. SERVICES GRID --- */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allServices.map((service) => (
              <div 
                key={service.id} 
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-transparent hover:border-orange-500 group flex flex-col h-full"
              >
                <div className="w-16 h-16 bg-orange-50 rounded-lg flex items-center justify-center text-orange-600 mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-orange-600 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                  {service.desc}
                </p>
                
                <Link 
                  to={service.link} 
                  className="inline-flex items-center text-gray-800 font-bold hover:text-orange-600 transition-colors mt-auto"
                >
                  Read More <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* --- 3. WHY CHOOSE US STRIP --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8">
           <div className="flex flex-col md:flex-row items-center justify-between gap-12 bg-gray-900 rounded-3xl p-8 md:p-16 text-white relative overflow-hidden">
              {/* Decoration */}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
              
              <div className="relative z-10 md:w-2/3">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Partner with 7SCRIPT?</h2>
                <p className="text-gray-400 mb-6 text-lg">
                  We don't just deliver code; we deliver value. With our diverse tech stack and domain expertise, we ensure your digital transformation is smooth and profitable.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                     <Zap className="text-orange-500" /> <span>Fast Delivery</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <Zap className="text-orange-500" /> <span>24/7 Support</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <Zap className="text-orange-500" /> <span>Agile Process</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 md:w-1/3 flex justify-center md:justify-end">
                 <Link 
                   to="/contact" 
                   className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg shadow-lg shadow-orange-600/30 transition-transform hover:-translate-y-1"
                 >
                   Get a Quote
                 </Link>
              </div>
           </div>
        </div>
      </section>

    </div>
  );
};

export default Services;