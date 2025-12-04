import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Monitor, 
  Smartphone, 
  Zap, 
  Search, 
  Layout, 
  Globe, 
  CheckCircle, 
  ArrowRight,
  MousePointer
} from 'lucide-react';

import img from "../assets/services/img2.avif";

const WebDesign = () => {

  // Features based on your "Speciality" image
  const features = [
    {
      title: "Responsive Design",
      desc: "We ensure your website looks perfect on all devices - from large desktop monitors to tablets and mobile phones.",
      icon: <Smartphone size={32} />
    },
    {
      title: "Fast Loading Speed",
      desc: "Optimized graphics and clean code structure to ensure your pages load instantly, reducing bounce rates.",
      icon: <Zap size={32} />
    },
    {
      title: "SEO Friendly",
      desc: "Built with semantic HTML5 architecture that helps search engines like Google understand and rank your content better.",
      icon: <Search size={32} />
    },
    {
      title: "User-Friendly Navigation",
      desc: "Logical information architecture and easy-to-use menus so your visitors find exactly what they are looking for.",
      icon: <Layout size={32} />
    },
    {
      title: "Cross-Browser Compatible",
      desc: "Tested rigorously across Chrome, Firefox, Safari, and Edge to ensure consistent performance for every user.",
      icon: <Globe size={32} />
    },
    {
      title: "Modern UI/UX",
      desc: "Aesthetically pleasing layouts with consistent fonts and colors that reflect your brand's professional identity.",
      icon: <Monitor size={32} />
    }
  ];

  return (
    <div className="font-sans">
      
      {/* --- 1. HERO SECTION --- */}
      <div className="relative bg-gray-900 text-white py-20 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-orange-500/20 rounded-full blur-2xl"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Web <span className="text-orange-500">Designing</span></h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            Designing digital experiences that convert visitors into loyal customers.
          </p>
          
          {/* Breadcrumb */}
          <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider bg-white/5 px-6 py-2 rounded-full border border-white/10">
            <Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
            <span className="text-gray-600">/</span>
            <Link to="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link>
            <span className="text-gray-600">/</span>
            <span className="text-orange-500">Web Design</span>
          </div>
        </div>
      </div>

      {/* --- 2. INTRO / WHY US SECTION --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-12">
          
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative group">
            <div className="absolute inset-0 bg-orange-500 rounded-2xl rotate-3 group-hover:rotate-6 transition-transform opacity-20"></div>
            <img 
              src={img}
              alt="Web Design Process" 
              className="relative rounded-2xl shadow-xl w-full object-cover h-[450px]"
            />
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <span className="text-orange-500 font-bold uppercase tracking-wider text-sm">Professional Web Services</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-6">
              We Craft Websites That <br />
              <span className="text-orange-500">Perform & Impress</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Your website is often the first interaction a potential client has with your business. At <strong>7SCRIPT TECHNOLOGIES</strong>, we don't just use templates; we create custom web designs that align with your brand strategy.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              We focus on the "Speciality" factors: <strong>User Experience (UX)</strong> and <strong>User Interface (UI)</strong>. Our designs are clean, modern, and built to guide the user towards taking action.
            </p>
            
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="text-orange-500 shrink-0 mt-1" size={20} />
                <span className="text-gray-700">Custom layouts tailored to your industry.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="text-orange-500 shrink-0 mt-1" size={20} />
                <span className="text-gray-700">Focus on lead generation and conversion.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="text-orange-500 shrink-0 mt-1" size={20} />
                <span className="text-gray-700">Maintenance & support after launch.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* --- 3. SPECIALITY GRID (Features) --- */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Our Design <span className="text-orange-500">Speciality</span>
            </h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              We adhere to the highest standards of web development to ensure quality and longevity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-xl border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-orange-50 rounded-lg flex items-center justify-center text-orange-500 mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. TOOLS STRIP --- */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-500 font-bold uppercase tracking-widest mb-8 text-xs">Tools We Use</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
             <span className="text-xl font-bold text-gray-400 hover:text-purple-500 transition-colors">Figma</span>
             <span className="text-xl font-bold text-gray-400 hover:text-pink-500 transition-colors">Adobe XD</span>
             <span className="text-xl font-bold text-gray-400 hover:text-orange-500 transition-colors">Sketch</span>
             <span className="text-xl font-bold text-gray-400 hover:text-blue-500 transition-colors">HTML5/CSS3</span>
             <span className="text-xl font-bold text-gray-400 hover:text-yellow-500 transition-colors">Bootstrap/Tailwind</span>
          </div>
        </div>
      </section>

      {/* --- 5. CTA SECTION --- */}
      <section className="py-24 bg-gray-900 relative overflow-hidden flex items-center justify-center">
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-block p-4 rounded-full bg-white/5 mb-6 animate-pulse">
            <MousePointer className="text-orange-500" size={32} />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Redesign Your Image?
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg">
            Let's build a website that not only looks great but also works as a powerful marketing tool for your business.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg shadow-lg shadow-orange-600/30 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              Get a Free Quote <ArrowRight size={20} />
            </Link>
            <Link 
              to="/services" 
              className="px-8 py-4 border border-gray-600 hover:border-white text-gray-300 hover:text-white font-bold rounded-lg transition-colors"
            >
              View Other Services
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default WebDesign;