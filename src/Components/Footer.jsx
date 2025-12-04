import React from 'react';
import { Link } from 'react-router-dom';
import {
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    Mail,
    Phone,
    MapPin,
    ChevronRight,
    Send
} from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-950 text-gray-300 pt-16 border-t border-gray-800 font-sans">
            <div className="container mx-auto px-4 md:px-8">

                {/* --- TOP SECTION: NEWSLETTER --- */}
                <div className="flex flex-col md:flex-row items-center justify-between bg-gray-900 p-8 rounded-2xl mb-12 border border-gray-800 shadow-xl">
                    <div className="mb-6 md:mb-0">
                        <h3 className="text-2xl font-bold text-white mb-2">Ready to get started?</h3>
                        <p className="text-gray-400">Subscribe to our newsletter for latest tech updates.</p>
                    </div>
                    <div className="flex w-full md:w-auto">
                        <Link to={"/contact"}>
                        <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg transition-colors flex items-center">
                            Contact Us
                        </button>
                        </Link>
                    </div>
                </div>

                {/* --- MAIN GRID --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Column 1: About Company */}
                    <div >
                        <h2 className="text-2xl font-bold text-white  flex gap-2">
                            7SCRIPT <span className="text-orange-500">TECHNOLOGIES</span>
                        </h2>
                        <p className='mb-6 text-gray-300 text-sm'>
                            PRIVATE LIMITED
                        </p>
                        <p className="text-gray-400 leading-relaxed mb-6 text-sm">
                            We are an innovative IT Startup dedicated to delivering scalable digital solutions. From web development to cloud hosting, we help businesses grow with cutting-edge technology.
                        </p>
                        {/* Social Icons */}

                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-6 border-b-2 border-orange-500 inline-block pb-1">
                            Quick Links
                        </h3>

                        <ul className="space-y-3">
                            {[
                                { name: 'Home', path: '/' },
                                { name: 'About Us', path: '/about' },
                                { name: 'Contact Us', path: '/contact' },
                                
                            ].map((item, index) => (
                                <li key={index}>
                                    <Link
                                        to={item.path}
                                        className="flex items-center gap-2 text-sm hover:text-orange-500 transition-colors"
                                    >
                                        <ChevronRight size={14} className="text-orange-500" />
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    {/* Column 3: Services (UPDATED) */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-6 border-b-2 border-orange-500 inline-block pb-1">
                            Our Services
                        </h3>
                        <ul className="space-y-3">

                            <li>
                                <Link to="/services/visual-designing" className="flex items-center gap-2 text-sm hover:text-orange-500 transition-colors">
                                    <ChevronRight size={14} className="text-orange-500" />
                                    Visual Designing
                                </Link>
                            </li>

                            <li>
                                <Link to="/services/web-design" className="flex items-center gap-2 text-sm hover:text-orange-500 transition-colors">
                                    <ChevronRight size={14} className="text-orange-500" />
                                    Web Design
                                </Link>
                            </li>

                            <li>
                                <Link to="/services/development" className="flex items-center gap-2 text-sm hover:text-orange-500 transition-colors">
                                    <ChevronRight size={14} className="text-orange-500" />
                                    Development
                                </Link>
                            </li>

                            <li>
                                <Link to="/services/mobile-app" className="flex items-center gap-2 text-sm hover:text-orange-500 transition-colors">
                                    <ChevronRight size={14} className="text-orange-500" />
                                    Mobile Application
                                </Link>
                            </li>

                            <li>
                                <Link to="/services/aws-hosting" className="flex items-center gap-2 text-sm hover:text-orange-500 transition-colors">
                                    <ChevronRight size={14} className="text-orange-500" />
                                    AWS Hosting
                                </Link>
                            </li>

                            <li>
                                <Link to="/services/testing" className="flex items-center gap-2 text-sm hover:text-orange-500 transition-colors">
                                    <ChevronRight size={14} className="text-orange-500" />
                                    Testing & QA
                                </Link>
                            </li>

                            <li>
                                <Link to="/services/security-audit" className="flex items-center gap-2 text-sm hover:text-orange-500 transition-colors">
                                    <ChevronRight size={14} className="text-orange-500" />
                                    Application Audit & Security
                                </Link>
                            </li>

                            <li>
                                <Link to="/services/mosa" className="flex items-center gap-2 text-sm hover:text-orange-500 transition-colors">
                                    <ChevronRight size={14} className="text-orange-500" />
                                    MOSA
                                </Link>
                            </li>

                            <li>
                                <Link to="/services/mlm-software" className="flex items-center gap-2 text-sm hover:text-orange-500 transition-colors">
                                    <ChevronRight size={14} className="text-orange-500" />
                                    MLM Software
                                </Link>
                            </li>

                        </ul>
                    </div>
                    {/* Column 4: Contact Info (UPDATED) */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-6 border-b-2 border-orange-500 inline-block pb-1">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-sm text-gray-400">
                                <MapPin size={20} className="text-orange-500 shrink-0 mt-1" />
                                <span>
                                    5th Floor, 502, Shivalik Shilp,<br />
                                    Iscon Cross Road, Jodhpur Char Rasta,<br />
                                    Ahmedabad, Gujarat - 380015, India.
                                </span>
                            </li>

                            <li className="flex items-center gap-3 text-sm text-gray-400">
                                <Mail size={20} className="text-orange-500 shrink-0" />
                                <span>support@7script.in</span>
                            </li>
                        </ul>
                    </div>

                </div>
            </div>

            {/* --- BOTTOM BAR --- */}
            <div className="bg-black py-6 mt-4">
                <div className="container mx-auto px-4 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                    <p>
                        &copy; {currentYear} <span className="text-gray-300 font-semibold">7SCRIPT TECHNOLOGIES PRIVATE LIMITED</span>. All Rights Reserved.
                    </p>

                </div>
            </div>
        </footer>
    );
};

export default Footer;