import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Cloud, 
  Server, 
  Database, 
  ShieldCheck, 
  Activity, 
  ArrowRight, 
  CheckCircle,
  Cpu,
  RefreshCw,
  Lock
} from 'lucide-react';

import img from "../assets/services/img6.avif";

const AwsHosting = () => {

  // AWS Specific Services
  const awsServices = [
    {
      title: "Cloud Migration",
      desc: "Move your legacy infrastructure to the cloud seamlessly. We handle the strategy, planning, and execution with zero downtime.",
      icon: <RefreshCw size={32} />
    },
    {
      title: "EC2 & Compute",
      desc: "Scalable virtual servers tailored to your needs. Whether you need high performance or cost optimization, we configure it right.",
      icon: <Cpu size={32} />
    },
    {
      title: "S3 Storage Solutions",
      desc: "Secure, scalable, and durable object storage for your data backups, media files, and data lakes.",
      icon: <Server size={32} />
    },
    {
      title: "Managed RDS (Databases)",
      desc: "Set up, operate, and scale a relational database in the cloud with just a few clicks. Supports MySQL, PostgreSQL, and MariaDB.",
      icon: <Database size={32} />
    },
    {
      title: "Security & Compliance",
      desc: "Enterprise-grade security using IAM, VPC, and WAF to ensure your data is protected against all modern threats.",
      icon: <ShieldCheck size={32} />
    },
    {
      title: "Auto Scaling & Load Balancing",
      desc: "Ensure your application handles traffic spikes effortlessly. Pay only for what you use with auto-scaling architecture.",
      icon: <Activity size={32} />
    }
  ];

  return (
    <div className="font-sans">
      
      {/* --- 1. HERO SECTION (AWS THEMED) --- */}
      <div className="relative bg-[#232f3e] text-white py-24 overflow-hidden">
        {/* AWS Hexagon Pattern Background */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        {/* Orange Glow (AWS Color) */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#ff9900]/20 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#ff9900]/10 rounded-full blur-3xl opacity-40"></div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          
          {/* Partner Badge */}
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-lg mb-8 shadow-lg animate-fade-in-up">
            <span className="font-bold text-[#232f3e]">AWS</span>
            <span className="h-4 w-[1px] bg-gray-400"></span>
            <span className="text-sm font-semibold text-gray-600 tracking-wide">OFFICIAL PARTNER</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Scalable <span className="text-[#ff9900]">Cloud Solutions</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Leverage the power of Amazon Web Services with 7SCRIPT. We design, build, and manage secure cloud infrastructures.
          </p>
          
          {/* Breadcrumb */}
          <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider bg-black/30 px-6 py-2 rounded-full border border-white/10">
            <Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
            <span className="text-gray-600">/</span>
            <Link to="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link>
            <span className="text-gray-600">/</span>
            <span className="text-[#ff9900]">AWS Hosting</span>
          </div>
        </div>
      </div>

      {/* --- 2. INTRO / PARTNER SECTION --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side */}
          <div className="w-full lg:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-l-8 border-[#ff9900]">
              <img 
                src={img}
                alt="Cloud Network" 
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#232f3e] to-transparent p-8">
                <h3 className="text-2xl font-bold text-white mb-1">Certified Experts</h3>
                <p className="text-gray-300 text-sm">Our team is AWS Certified Solutions Architect Associate level qualified.</p>
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Why Choose AWS with <br />
              <span className="text-[#ff9900]">7SCRIPT TECHNOLOGIES?</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Amazon Web Services (AWS) is the world's most comprehensive and broadly adopted cloud platform. As an <strong>Official AWS Partner</strong>, we help you navigate the complexity of the cloud.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Whether you are a startup looking to deploy your first app or an enterprise needing a complex migration, we optimize your architecture for <strong>Performance, Cost, and Security</strong>.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg border border-gray-100">
                <CheckCircle className="text-[#ff9900]" size={20} />
                <span className="font-semibold text-gray-700">Cost Optimization</span>
              </div>
              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg border border-gray-100">
                <CheckCircle className="text-[#ff9900]" size={20} />
                <span className="font-semibold text-gray-700">24/7 Monitoring</span>
              </div>
              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg border border-gray-100">
                <CheckCircle className="text-[#ff9900]" size={20} />
                <span className="font-semibold text-gray-700">Disaster Recovery</span>
              </div>
              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg border border-gray-100">
                <CheckCircle className="text-[#ff9900]" size={20} />
                <span className="font-semibold text-gray-700">DevOps Support</span>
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
              Our Cloud <span className="text-[#ff9900]">Capabilities</span>
            </h2>
            <div className="w-24 h-1 bg-[#ff9900] mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              End-to-end cloud services to transform your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {awsServices.map((service, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-b-4 border-transparent hover:border-[#ff9900] group"
              >
                <div className="w-16 h-16 bg-[#fff4e3] rounded-2xl flex items-center justify-center text-[#ff9900] mb-6 group-hover:bg-[#232f3e] group-hover:text-[#ff9900] transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
                <Link to="/contact" className="inline-flex items-center text-[#232f3e] font-bold text-sm hover:text-[#ff9900] transition-colors">
                  Learn More <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. AWS BENEFITS STRIP --- */}
      <section className="py-16 bg-[#232f3e] text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
            <div>
              <h3 className="text-2xl font-bold mb-2">Pay-As-You-Go Pricing</h3>
              <p className="text-gray-400">No upfront costs. Pay only for the computing power you use.</p>
            </div>
            <div className="h-12 w-[1px] bg-gray-600 hidden md:block"></div>
            <div>
              <h3 className="text-2xl font-bold mb-2">Global Infrastructure</h3>
              <p className="text-gray-400">Deploy your app in multiple regions around the world in minutes.</p>
            </div>
            <div className="h-12 w-[1px] bg-gray-600 hidden md:block"></div>
            <div>
              <h3 className="text-2xl font-bold mb-2">99.99% Reliability</h3>
              <p className="text-gray-400">Built to handle enterprise workloads with zero downtime.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- 5. CTA SECTION --- */}
      <section className="py-20 bg-white text-center relative overflow-hidden">
         {/* Decoration */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-[#ff9900]/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#232f3e]/10 rounded-full blur-2xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="inline-block p-4 rounded-full bg-[#fff4e3] mb-6">
            <Lock className="text-[#ff9900]" size={32} />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
            Ready to Migrate to Cloud?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-10 text-lg">
            Get a free consultation and architecture review from our AWS certified experts.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-[#ff9900] hover:bg-[#e68a00] text-white font-bold rounded-lg shadow-lg shadow-orange-500/30 transition-transform hover:-translate-y-1">
              Get Free Consultation
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AwsHosting;