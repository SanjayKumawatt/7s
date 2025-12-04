import React from 'react';
import { Target, Eye, Award, Users, Lightbulb, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import img from "../assets/about.avif";
import SpecialityAndProcess from '../Components/SpecialityAndProcess';


const About = () => {
  
  // Team Data (Dummy Data - Baad mein apni team ki photos laga lena)
 

  return (
    <div className="font-sans">
      
      {/* --- 1. HERO HEADER SECTION --- */}
      <div className="relative bg-gray-900 text-white py-24">
        {/* Abstract Background Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black to-gray-900 opacity-90"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">About Us</h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-6">
            Innovating the future with code. We are 7SCRIPT.
          </p>
          {/* Breadcrumb */}
          <div className="flex justify-center items-center gap-2 text-sm text-orange-500 font-semibold uppercase tracking-wider">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </div>
        </div>
      </div>

      {/* --- 2. WHO WE ARE (Story) --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            
            {/* Image Side */}
            <div className="w-full lg:w-1/2 relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-orange-100 rounded-full z-0"></div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gray-100 rounded-full z-0"></div>
              <img 
                src={img} 
                alt="Office Team" 
                className="relative z-10 rounded-xl shadow-2xl w-full object-cover h-[400px]"
              />
            </div>

            {/* Text Side */}
            <div className="w-full lg:w-1/2">
              <span className="text-orange-500 font-bold uppercase tracking-wider text-sm">Who We Are</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-6">
                Building Digital Success for <br />
                <span className="text-orange-500">Businesses Worldwide</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                <strong className="text-gray-800">7SCRIPT TECHNOLOGIES PRIVATE LIMITED</strong> is a dynamic IT startup based in Ahmedabad, Gujarat. We specialize in transforming complex business problems into elegant digital solutions.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Founded with a vision to empower businesses with the latest technology, we have quickly grown into a team of passionate developers, designers, and strategists. Whether it's a simple website or a complex cloud infrastructure, we deliver excellence.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-orange-500" />
                  <span className="font-semibold text-gray-700">Certified Experts</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-orange-500" />
                  <span className="font-semibold text-gray-700">On-Time Delivery</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-orange-500" />
                  <span className="font-semibold text-gray-700">24/7 Support</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-orange-500" />
                  <span className="font-semibold text-gray-700">Scalable Code</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- 3. MISSION & VISION --- */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-8">
          
          {/* Mission Card */}
          <div className="bg-white p-10 rounded-xl shadow-lg border-l-4 border-orange-500 hover:-translate-y-2 transition-transform duration-300">
            <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mb-6">
              <Target size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To provide affordable, high-quality, and scalable IT solutions that enable startups and enterprises to achieve their digital goals efficiently. We aim to simplify technology for everyone.
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-white p-10 rounded-xl shadow-lg border-l-4 border-gray-800 hover:-translate-y-2 transition-transform duration-300">
            <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center text-gray-800 mb-6">
              <Eye size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To be recognized as a global leader in software development and digital transformation, known for our innovation, integrity, and customer-centric approach.
            </p>
          </div>

        </div>
      </section>

      <SpecialityAndProcess/>

      {/* --- 4. CORE VALUES --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <span className="text-orange-500 font-bold uppercase tracking-wider text-sm">Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
              Our Core <span className="text-orange-500">Values</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Innovation", icon: <Lightbulb />, desc: "We constantly explore new technologies to stay ahead." },
              { title: "Quality", icon: <Award />, desc: "We never compromise on the standard of our code." },
              { title: "Teamwork", icon: <Users />, desc: "Collaborative effort is the key to our success." },
              { title: "Punctuality", icon: <Clock />, desc: "We value your time and deliver projects on schedule." },
            ].map((item, index) => (
              <div key={index} className="text-center p-6 border border-gray-100 rounded-lg hover:shadow-xl transition-all duration-300 group">
                <div className="w-16 h-16 mx-auto bg-gray-50 rounded-full flex items-center justify-center text-gray-600 group-hover:bg-orange-500 group-hover:text-white transition-colors mb-4">
                  {React.cloneElement(item.icon, { size: 32 })}
                </div>
                <h4 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h4>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* --- 6. CTA BOTTOM --- */}
      <section className="py-16 bg-orange-600 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Ready to start your journey with us?</h2>
          <p className="text-orange-100 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help your business grow with our custom IT solutions.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center gap-2 bg-white text-orange-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-lg"
          >
            Contact Us Today <ArrowRight size={20} />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default About;