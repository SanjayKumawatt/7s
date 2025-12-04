import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Plane } from 'lucide-react';

const Contact = () => {
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    requirements: [], // Checkboxes ke liye array
    message: ''
  });

  // Checkbox options exactly as per the image
  const requirementOptions = [
    "Visual Designing",
    "Website Design",
    "Web Development",
    "Customized Software Development",
    "Digital Marketing", // Image ke hisaab se rakha hai
    "Mobile Applications",
    "Web Hosting",
    "Open source customization",
    "Facebook application"
  ];

  // Handle Text Inputs
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Checkboxes
  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    let updatedRequirements = [...formData.requirements];

    if (checked) {
      updatedRequirements.push(value);
    } else {
      updatedRequirements = updatedRequirements.filter((item) => item !== value);
    }

    setFormData({ ...formData, requirements: updatedRequirements });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    alert("Thanks! We have received your requirements.");
    // Reset Form
    setFormData({ 
      name: '', email: '', phone: '', company: '', 
      requirements: [], message: '' 
    });
  };

  return (
    <div className="font-sans">
      
      {/* --- HERO HEADER --- */}
      <div className="relative bg-gray-950 text-white py-20 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl opacity-50"></div>
        <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-orange-500/30">
             <Plane size={32} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in <span className="text-orange-500">Touch</span></h1>
          <p className="text-lg text-gray-300 max-w-xl mx-auto">
            Have a project in mind? Select your requirements and let's talk.
          </p>
        </div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* --- LEFT SIDE: CONTACT FORM --- */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-8 uppercase tracking-wide border-b pb-4 inline-block">
                Get In Touch
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name & Email Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">Name *</label>
                    <input 
                      type="text" id="name" name="name" required placeholder="e.g. Adam Smith" value={formData.name} onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 transition-colors bg-gray-50"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">Email address *</label>
                    <input 
                      type="email" id="email" name="email" required placeholder="e.g. mail@example.com" value={formData.email} onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 transition-colors bg-gray-50"
                    />
                  </div>
                </div>

                {/* Phone & Company Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2">Phone</label>
                    <input 
                      type="tel" id="phone" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 transition-colors bg-gray-50"
                    />
                  </div>
                   <div>
                    <label htmlFor="company" className="block text-sm font-bold text-gray-700 mb-2">Company Name</label>
                    <input 
                      type="text" id="company" name="company" placeholder="e.g. PI Studio" value={formData.company} onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 transition-colors bg-gray-50"
                    />
                  </div>
                </div>
                
                {/* --- REQUIREMENT SECTION (UPDATED) --- */}
                <div>
                  <label className="block text-sm font-bold text-orange-600 mb-4">Requirement for *</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {requirementOptions.map((option, index) => (
                      <div key={index} className="flex items-center">
                        <input 
                          type="checkbox" 
                          id={`req-${index}`} 
                          value={option}
                          checked={formData.requirements.includes(option)}
                          onChange={handleCheckboxChange}
                          className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500 cursor-pointer"
                        />
                        <label htmlFor={`req-${index}`} className="ml-2 text-sm text-gray-600 cursor-pointer hover:text-orange-600 transition-colors">
                          {option}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <textarea 
                    id="message" name="message" rows="4" placeholder="Message..." value={formData.message} onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 transition-colors bg-gray-50 resize-none"
                  ></textarea>
                </div>

                {/* Captcha Placeholder & Button */}
                <div className="space-y-4">


                  <button 
                    type="submit" 
                    className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded shadow-md transition-transform transform hover:-translate-y-1 w-full md:w-auto"
                  >
                    Send Message
                  </button>
                </div>

              </form>
            </div>

            {/* --- RIGHT SIDE: CONTACT INFO (Unchanged) --- */}
            <div className="lg:pl-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-8 uppercase tracking-wide border-b pb-4 inline-block">
                Contact Us
              </h2>
              <div className="space-y-8">
                

                {/* Email & Phone */}
                <div className="space-y-3">
                   <div className="flex items-center gap-4">
                      <Mail className="text-orange-600 shrink-0" size={18} />
                      <span className="text-sm text-orange-600 font-medium cursor-pointer hover:underline">support@7script.in</span>
                   </div>
                   
                </div>

                {/* Office Address (Ahmedabad) */}
                <div className="flex items-start gap-4">
                  <MapPin className="text-orange-600 mt-1 shrink-0" size={20} />
                  <div>
                    <h4 className="font-bold text-gray-800 text-sm">Office Address</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      5th Floor, 502, Shivalik Shilp,<br/>
                      Iscon Cross Road, Jodhpur Char Rasta,<br/>
                      Ahmedabad, Gujarat 380015
                    </p>
                  </div>
                </div>
                 

              </div>
            </div>

          </div>
        </div>
      </section>


    </div>
  );
};

export default Contact;