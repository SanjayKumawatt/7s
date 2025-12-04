import React from 'react';
import { Link } from 'react-router-dom';
import { 
  PenTool, 
  Layers, 
  Image as ImageIcon, 
  Layout, 
  CheckCircle, 
  ArrowRight, 
  Palette,
  Monitor
} from 'lucide-react';
import img from "../assets/services/img1.png";

const VisualDesigning = () => {

  // Data based on your "What We Offer" image reference
  const subServices = [
    {
      title: "Logo Design",
      desc: "Your logo is the face of your brand. We create memorable, timeless, and versatile logos that reflect your business identity perfectly.",
      icon: <PenTool size={32} />
    },
    {
      title: "Corporate Branding",
      desc: "We build complete brand identities including business cards, letterheads, envelopes, and brand guidelines to ensure consistency.",
      icon: <Layout size={32} />
    },
    {
      title: "Print Media",
      desc: "From brochures and flyers to banners and packaging, we design high-quality print materials that grab attention instantly.",
      icon: <Layers size={32} />
    },
    {
      title: "Advertising Creatives",
      desc: "Engaging visuals for social media campaigns, Google ads, and billboards that drive higher click-through rates and conversions.",
      icon: <ImageIcon size={32} />
    }
  ];

  const designTools = ["Adobe Photoshop", "Adobe Illustrator", "CorelDraw", "Figma", "Adobe InDesign", "Canva Pro"];

  return (
    <div className="font-sans">
      
      {/* --- 1. HERO SECTION --- */}
      <div className="relative bg-gray-900 text-white py-20 overflow-hidden">
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3"></div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Visual <span className="text-orange-500">Designing</span></h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            We don't just design graphics; we design experiences that speak to your audience.
          </p>
          
          {/* Breadcrumb */}
          <div className="flex justify-center items-center gap-2 text-sm font-semibold tracking-wider bg-white/5 inline-flex px-6 py-2 rounded-full">
            <Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
            <span className="text-gray-600">/</span>
            <Link to="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link>
            <span className="text-gray-600">/</span>
            <span className="text-orange-500">Visual Designing</span>
          </div>
        </div>
      </div>

      {/* --- 2. INTRO SECTION --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-12">
          
          <div className="w-full lg:w-1/2">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-orange-100 rounded-lg -z-10"></div>
              <img 
                src={img} 
                alt="Graphic Designer working" 
                className="rounded-lg shadow-xl w-full object-cover h-[400px]"
              />
              
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Bring Your Ideas to <span className="text-orange-500">Life</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              At <strong>7SCRIPT TECHNOLOGIES</strong>, we understand that visual appeal is the first step towards customer engagement. Our team of creative graphic designers uses a mix of artistic skills and marketing insights to create visuals that not only look good but also sell.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Whether you are a startup looking for a logo or an established brand needing a visual overhaul, we have the expertise to deliver pixel-perfect designs.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
                <CheckCircle size={18} className="text-orange-500" />
                <span className="text-sm font-medium text-gray-700">Creative Concepts</span>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
                <CheckCircle size={18} className="text-orange-500" />
                <span className="text-sm font-medium text-gray-700">Fast Turnaround</span>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
                <CheckCircle size={18} className="text-orange-500" />
                <span className="text-sm font-medium text-gray-700">Unlimited Revisions</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- 3. SERVICES GRID --- */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <span className="text-orange-500 font-bold uppercase tracking-wider text-sm">What We Offer</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
              Our Design <span className="text-orange-500">Solutions</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {subServices.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group border-t-4 border-transparent hover:border-orange-500">
                <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center text-orange-500 mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
                <Link to="/contact" className="text-orange-600 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Get Started <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. TOOLS & TECH --- */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-500 font-medium mb-8">We use the latest industry-standard tools</p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Text based logos for simplicity, you can replace with Image Logos */}
             {designTools.map((tool, index) => (
               <span key={index} className="text-xl md:text-2xl font-bold text-gray-400 hover:text-gray-800 cursor-default">
                 {tool}
               </span>
             ))}
          </div>
        </div>
      </section>

      {/* --- 5. CTA SECTION --- */}
      <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-orange-600/10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6 text-orange-500 animate-bounce">
            <Palette size={40} />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Need a Creative Design?</h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8 text-lg">
            Let's create something unique that sets your brand apart from the competition.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/contact" className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-lg shadow-lg transition-transform hover:-translate-y-1">
              Start Your Project
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default VisualDesigning;