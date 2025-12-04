import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState(null);

  // Services list filtering out 'Digital Marketing' as requested
  const servicesList = [
    { name: "Visual Designing", path: "/services/visual-designing" },
    { name: "Web Design", path: "/services/web-design" },
    { name: "Development", path: "/services/development" },
    { name: "Mobile Application", path: "/services/mobile-app" },
    { name: "Web Hosting", path: "/services/web-hosting" },
    { name: "AWS Hosting", path: "/services/aws-hosting" },
    { name: "Testing", path: "/services/testing" },
    { name: "Application Audit & Security", path: "/services/security-audit" },
    { name: "MOSA", path: "/services/mosa" },
    { name: "MLM Software", path: "/services/mlm-software" },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setActiveMobileDropdown(null); // Reset dropdowns on toggle
  };

  const toggleMobileDropdown = (menu) => {
    setActiveMobileDropdown(activeMobileDropdown === menu ? null : menu);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-md font-sans">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* --- LOGO SECTION --- */}
          <Link to="/" className="flex flex-col justify-center z-50">
             {/* Replace this text with your <img> tag if you have a logo file */}
            <h1 className="text-xl md:text-2xl font-bold text-gray-800 leading-tight">
              7SCRIPT <span className="text-orange-500">TECHNOLOGIES</span>
            </h1>
            <span className="text-[10px] md:text-xs font-semibold text-gray-500 tracking-wider">
              PRIVATE LIMITED
            </span>
          </Link>

          {/* --- DESKTOP NAVIGATION --- */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `font-semibold transition-colors duration-300 hover:text-orange-500 ${isActive ? 'text-orange-500' : 'text-gray-700'}`
              }
            >
              HOME
            </NavLink>

            {/* About Us (Simple Link based on request, can be dropdown too) */}
            <div className="relative group h-full flex items-center">
                <NavLink 
                to="/about" 
                className={({ isActive }) => 
                    `flex items-center gap-1 font-semibold transition-colors duration-300 hover:text-orange-500 ${isActive ? 'text-orange-500' : 'text-gray-700'}`
                }
                >
                ABOUT US
                </NavLink>
            </div>

            {/* Services Dropdown - Desktop */}
            <div className="relative group h-full flex items-center">
              <button className="flex items-center gap-1 font-semibold text-gray-700 hover:text-orange-500 transition-colors duration-300 focus:outline-none">
                SERVICES <ChevronDown size={16} />
              </button>

              {/* Dropdown Menu */}
              <div className="absolute top-full left-0 mt-0 w-64 bg-white border-t-4 border-orange-500 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                <ul className="py-2">
                  {servicesList.map((service, index) => (
                    <li key={index} className="border-b border-gray-100 last:border-none">
                      <Link 
                        to={service.path} 
                        className="block px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                      >
                        {service.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <NavLink 
              to="/contact" 
              className={({ isActive }) => 
                `font-semibold transition-colors duration-300 hover:text-orange-500 ${isActive ? 'text-orange-500' : 'text-gray-700'}`
              }
            >
              CONTACT US
            </NavLink>
          </nav>

          {/* --- MOBILE MENU BUTTON --- */}
          <div className="md:hidden z-50">
            <button onClick={toggleMobileMenu} className="text-gray-700 hover:text-orange-500 focus:outline-none">
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* --- MOBILE MENU DRAWER --- */}
      <div className={`md:hidden bg-white border-t border-gray-100 absolute w-full left-0 transition-all duration-300 ease-in-out shadow-lg ${isMobileMenuOpen ? 'top-20 opacity-100 visible' : 'top-[-500px] opacity-0 invisible'}`}>
        <div className="flex flex-col px-4 py-4 space-y-4">
          <Link to="/" onClick={toggleMobileMenu} className="font-semibold text-gray-700 hover:text-orange-500 border-b border-gray-100 pb-2">
            HOME
          </Link>
          
          <Link to="/about" onClick={toggleMobileMenu} className="font-semibold text-gray-700 hover:text-orange-500 border-b border-gray-100 pb-2">
            ABOUT US
          </Link>

          {/* Mobile Services Accordion */}
          <div>
            <button 
              onClick={() => toggleMobileDropdown('services')} 
              className="flex items-center justify-between w-full font-semibold text-gray-700 hover:text-orange-500 border-b border-gray-100 pb-2"
            >
              SERVICES <ChevronDown size={16} className={`transition-transform ${activeMobileDropdown === 'services' ? 'rotate-180' : ''}`} />
            </button>
            
            {/* Sub-menu */}
            <div className={`bg-gray-50 overflow-hidden transition-all duration-300 ${activeMobileDropdown === 'services' ? 'max-h-[500px] mt-2' : 'max-h-0'}`}>
              <ul className="flex flex-col pl-4 text-sm space-y-3 py-3 text-gray-600">
                {servicesList.map((service, index) => (
                  <li key={index}>
                    <Link to={service.path} onClick={toggleMobileMenu} className="block hover:text-orange-500">
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Link to="/contact" onClick={toggleMobileMenu} className="font-semibold text-gray-700 hover:text-orange-500 pb-2">
            CONTACT US
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;