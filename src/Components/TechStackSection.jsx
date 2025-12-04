import React from 'react';
import { Database, Cloud, Smartphone, Monitor, Code2, Server, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const TechStackSection = () => {
  
  const techCategories = [
    {
      id: 1,
      title: "Frontend Development",
      icon: <Monitor size={32} />,
      description: "Creating responsive and interactive user interfaces.",
      techs: ["React.js", "Next.js", "Tailwind CSS", "Vue.js", "HTML5/CSS3"]
    },
    {
      id: 2,
      title: "Backend Development",
      icon: <Server size={32} />,
      description: "Robust server-side logic and API integrations.",
      techs: ["Node.js", "Python (Django/Flask)", "PHP (Laravel)", "Java", "GoLang"]
    },
    {
      id: 3,
      title: "Mobile App Dev",
      icon: <Smartphone size={32} />,
      description: "Native and Cross-platform mobile applications.",
      techs: ["React Native", "Flutter", "Swift (iOS)", "Kotlin (Android)"]
    },
    {
      id: 4,
      title: "Database & Cloud",
      icon: <Cloud size={32} />,
      description: "Secure data storage and scalable cloud infrastructure.",
      techs: ["AWS", "Google Cloud", "MongoDB", "MySQL", "PostgreSQL", "Firebase"]
    },
    {
      id: 5,
      title: "CMS & E-Commerce",
      icon: <Database size={32} />,
      description: "Easy content management and online store solutions.",
      techs: ["WordPress", "Shopify", "Magento", "Strapi", "Webflow"]
    },
    {
      id: 6,
      title: "Emerging Tech",
      icon: <Code2 size={32} />,
      description: "Future-ready solutions like AI and Blockchain.",
      techs: ["AI/ML Integration", "Blockchain", "IoT", "AR/VR"]
    }
  ];

  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* --- HEADING --- */}
        <div className="text-center mb-16">
          <span className="text-orange-500 font-bold tracking-wider uppercase text-sm">Our Expertise</span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mt-2">
            Technologies We <span className="text-orange-500">Master</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            We use the latest tools and frameworks to ensure your digital product is fast, secure, and scalable.
          </p>
        </div>

        {/* --- TECH GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {techCategories.map((cat) => (
            <div key={cat.id} className="bg-gray-50 rounded-xl p-8 hover:shadow-xl transition-shadow duration-300 border border-gray-100 hover:border-orange-200 group">
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-lg bg-white shadow-sm flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800">{cat.title}</h3>
              </div>
              
              <p className="text-gray-600 text-sm mb-6 h-10">
                {cat.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {cat.techs.map((tech, index) => (
                  <span 
                    key={index} 
                    className="px-3 py-1 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-full shadow-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* --- CALL TO ACTION (CTA) STRIP --- */}
        {/* Ye part page ki length badhayega aur user ko contact page par bhejega */}
        <div className="w-full bg-gradient-to-r from-orange-600 to-orange-500 rounded-2xl p-8 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
          
          {/* Decorative Circles */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-white opacity-10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-white opacity-10 rounded-full translate-x-1/3 translate-y-1/3"></div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Have a Project in Mind?
            </h2>
            <p className="text-orange-100 text-lg md:text-xl max-w-2xl mx-auto mb-8">
              Let's discuss how 7SCRIPT TECHNOLOGIES can help your business grow with our custom digital solutions.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                to="/contact" 
                className="px-8 py-4 bg-white text-orange-600 font-bold rounded-lg shadow-lg hover:bg-gray-100 transition-transform transform hover:-translate-y-1"
              >
                Start a Project
              </Link>
              
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TechStackSection;