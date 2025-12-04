import React from 'react';
import { 
  Quote, 
  Search, 
  BarChart2, 
  Lightbulb, 
  Monitor, 
  Handshake, 
  Rocket, 
  Wrench 
} from 'lucide-react';

const SpecialityAndProcess = () => {
  
  const specialities = [
    "Latest Technologies",
    "Cross-browser compatibility",
    "Search engine-optimization",
    "Logical information architecture",
    "Easy-to-use navigation",
    "Fast-loading pages & graphics",
    "Consistent design, color & fonts",
    "User Friendly"
  ];

  const processSteps = [
    { id: 1, title: "User Research", icon: <Search size={24} /> },
    { id: 2, title: "Analysis", icon: <BarChart2 size={24} /> },
    { id: 3, title: "Designing", icon: <Lightbulb size={24} /> },
    { id: 4, title: "Developing", icon: <Monitor size={24} /> },
    { id: 5, title: "Approval", icon: <Handshake size={24} /> },
    { id: 6, title: "Launch", icon: <Rocket size={24} /> },
    { id: 7, title: "Maintenance", icon: <Wrench size={24} /> },
  ];

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* --- TOP SECTION: SPECIALITY & TEXT --- */}
        <div className="flex flex-col lg:flex-row gap-12 mb-20">
          
          {/* Left Side: SPECIALITY Sidebar */}
          <div className="w-full lg:w-1/4">
            <div className="border-2 border-orange-300 p-6 relative">
              {/* Decorative Corner Lines (Optional for exact look) */}
              <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-orange-500 bg-white"></div>
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-orange-500 bg-white"></div>

              <h3 className="text-2xl font-bold text-gray-800 text-center uppercase mb-6 tracking-wide border-b pb-4">
                Speciality
              </h3>
              <ul className="space-y-3 text-right">
                {specialities.map((item, index) => (
                  <li key={index} className="text-sm text-gray-600 hover:text-orange-500 transition-colors font-medium">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Side: CONTENT */}
          <div className="w-full lg:w-3/4">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 leading-relaxed">
              We are a group of experienced designers and developers. We set new standards in user experience & make future happen.
            </h2>
            
            <div className="flex gap-4 mb-6">
              <div className="shrink-0">
                <Quote className="text-orange-500 rotate-180 fill-current opacity-20" size={48} />
              </div>
              <div className="space-y-4 text-gray-600 leading-relaxed text-sm md:text-base text-justify">
                <p>
                  <span className="font-bold text-gray-800">7SCRIPT TECHNOLOGIES PRIVATE LIMITED</span> is a top website development, Web designing as well as digital marketing Company. We dedicate you in delivering outstanding creativity in website development for various types of business categories. Our professional Website Developers also keep a watch on the updated technology and the most up-to-date trends on all web platforms for making our clients one step in front of competitors.
                </p>
                <p>
                  Web development and designing is an essential feature of digital marketing connecting the expertise of developing a strong and effective page for a company to make sure that the clients have a good experience.
                </p>
              </div>
            </div>
            
            <p className="font-bold text-gray-800 mt-6 border-l-4 border-orange-500 pl-4 py-1 bg-orange-50">
              We provide Quick free support.
            </p>
          </div>
        </div>

        {/* --- BOTTOM SECTION: PROCESS FLOW --- */}
        <div className="relative mt-16">
          <h2 className="text-center text-3xl font-bold text-gray-800 mb-16 uppercase">
            7SCRIPT <span className="text-orange-500">PROCESS FLOW</span>
          </h2>

          {/* Flow Container */}
          <div className="flex flex-wrap justify-center items-start gap-8 md:gap-4 relative">
            
            {/* Dashed Line (Desktop Only Background) */}
            <div className="hidden md:block absolute top-10 left-10 right-10 h-0.5 border-t-2 border-dashed border-orange-200 -z-10"></div>

            {processSteps.map((step, index) => (
              <div key={step.id} className="flex flex-col items-center w-32 md:w-36 group relative z-10">
                
                {/* Icon Circle */}
                <div className="w-20 h-20 rounded-full bg-white border-2 border-orange-500 text-orange-500 flex items-center justify-center shadow-md mb-4 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300 transform group-hover:-translate-y-2">
                  {step.icon}
                </div>
                
                {/* Label */}
                <h4 className="font-bold text-gray-700 text-sm text-center">
                  {step.title}
                </h4>

                {/* Mobile Connector Line (Vertical) */}
                {index !== processSteps.length - 1 && (
                  <div className="md:hidden w-0.5 h-8 bg-dashed border-l-2 border-orange-300 border-dashed my-2"></div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default SpecialityAndProcess;