import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

import img1 from "../assets/hero/img1.avif";
import img2 from "../assets/hero/img2.avif";
import img3 from "../assets/hero/img3.avif";

// Data Array - Yahan tu apni images aur text change kar sakta hai
const heroContent = [
  {
    title: "Deploy",
    description: "Happy to announce that 7SCRIPT TECHNOLOGIES is an Official AWS Partner now. We provide scalable cloud solutions.",
    image: img1, // AWS/Cloud placeholder
    color: "text-blue-500", // Glow color for this slide
    glow: "shadow-blue-500/50"
  },
  {
    title: "Design",
    description: "We craft intuitive and stunning user interfaces that engage your audience and elevate your brand identity.",
    image: img2, // Design placeholder
    color: "text-purple-500",
    glow: "shadow-purple-500/50"
  },
  {
    title: "Develop",
    description: "Building robust, secure, and scalable software solutions tailored specifically to your business needs.",
    image: img3, // Coding placeholder
    color: "text-green-500",
    glow: "shadow-green-500/50"
  }
];

const HeroSection = () => {
  const [loopNum, setLoopNum] = useState(0); // Kaunsa content abhi chal raha hai (0, 1, 2)
  const [isDeleting, setIsDeleting] = useState(false); // Kya hum text delete kar rahe hain?
  const [text, setText] = useState(''); // Current typing text
  const [delta, setDelta] = useState(150); // Typing speed
  const [index, setIndex] = useState(0); // Current active slide index (for image/desc syncing)

  // Typing Logic
  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, delta);

    return () => clearInterval(ticker);
  }, [text, delta]);

  const tick = () => {
    let i = loopNum % heroContent.length;
    let fullText = heroContent[i].title;
    
    // Agar delete kar rahe hain toh ek letter kam, nahi toh ek letter zyada
    let updatedText = isDeleting 
      ? fullText.substring(0, text.length - 1) 
      : fullText.substring(0, text.length + 1);

    setText(updatedText);

    // Typing speed control
    if (isDeleting) {
      setDelta(50); // Deleting fast
    } else {
      setDelta(150); // Typing normal
    }

    // Word Complete
    if (!isDeleting && updatedText === fullText) {
      setIndex(i); // SET IMAGE & DESC NOW (Jab word pura type ho jaye)
      setIsDeleting(true);
      setDelta(2000); // Wait before deleting (Hold logic)
    } 
    // Word Deleted Fully
    else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1); // Move to next word
      setDelta(500); // Pause before typing next
    }
  };

  const currentContent = heroContent[index];

  return (
    <section className="relative w-full min-h-[90vh] bg-black text-white overflow-hidden flex items-center justify-center">
      
      {/* Background Gradient Spotlights */}
      <div className={`absolute top-0 left-0 w-96 h-96 bg-opacity-20 blur-[150px] rounded-full transition-colors duration-1000 ${currentContent.color.replace('text-', 'bg-')}`}></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/10 blur-[150px] rounded-full"></div>

      <div className="container mx-auto px-4 md:px-8 flex flex-col-reverse md:flex-row items-center justify-between z-10">
        
        {/* --- LEFT SIDE: IMAGE --- */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-start mt-10 md:mt-0 relative group">
          
          {/* Glowing Back Effect */}
          <div className={`absolute inset-0 bg-gradient-to-r from-transparent to-white/10 rounded-xl blur-xl transition-all duration-700 opacity-30 group-hover:opacity-50`}></div>
          
          {/* Main Image */}
          <div className={`relative w-[300px] h-[200px] md:w-[500px] md:h-[350px] rounded-xl overflow-hidden border border-white/10 transition-all duration-700 transform hover:scale-105 ${currentContent.glow} shadow-2xl`}>
            {/* Image Fade Transition Key using 'index' to trigger re-render animation */}
            <img 
              key={index} 
              src={currentContent.image} 
              alt={currentContent.title} 
              className="w-full h-full object-cover animate-fade-in"
            />
            

          </div>
        </div>

        {/* --- RIGHT SIDE: TEXT --- */}
        <div className="w-full md:w-1/2 text-left pl-0 md:pl-10">
          
          {/* Dynamic Typing Title */}
          <h1 className="text-4xl md:text-7xl font-bold mb-6 font-mono tracking-tighter">
            We <span className="text-gray-400">{`{`}</span> 
            <span className={`mx-2 ${currentContent.color}`}>
              {text}
            </span>
            <span className="animate-blink border-r-4 border-orange-500 ml-1"></span>
            <span className="text-gray-400">{`}`}</span>
          </h1>

          {/* Dynamic Description */}
          <div className="min-h-[100px]"> {/* Fixed height to prevent layout jump */}
            <p key={index} className="text-lg md:text-xl text-gray-300 leading-relaxed animate-slide-up">
              {currentContent.description}
            </p>
          </div>

          

        </div>
      </div>

      {/* CSS Animations (Tailwind config me add kar sakte ho, but yaha inline style se kaam chal jayega for simple fade) */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          50% { opacity: 0; }
        }
        .animate-fade-in { animation: fadeIn 0.8s ease-out forwards; }
        .animate-slide-up { animation: slideUp 0.6s ease-out forwards; }
        .animate-blink { animation: blink 1s step-end infinite; }
      `}</style>
    </section>
  );
};

export default HeroSection;