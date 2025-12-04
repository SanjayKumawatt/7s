import React from 'react';
import { ArrowRight } from 'lucide-react';

import img from "../assets/robot.avif"
import { Link } from 'react-router-dom';

const ImaginationSection = () => {
  return (
    <section className="w-full flex flex-col md:flex-row">

      {/* --- LEFT SIDE: IMAGE --- */}
      <div className="w-full md:w-1/2 relative min-h-[400px] bg-gray-900">
        {/* NOTE: Yahan maine ek Unsplash ki 'Digital Brain/Network' image use ki hai.
           Tu apni asli 'brain.png' image yahan laga lena.
        */}
        <img
          src={img}
          alt="Digital Brain Imagination"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        {/* Optional: Dark overlay taaki image jyada bright na lage */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
      </div>

      {/* --- RIGHT SIDE: CONTENT --- */}
      <div className="w-full md:w-1/2 bg-[#00607a] text-white p-8 md:p-16 lg:p-24 flex flex-col justify-center">
        {/* 'bg-[#00607a]' ye wo specific Teal color hai jo image me hai */}

        <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
          Imagination is the beginning of creation
        </h2>

        <p className="text-gray-200 text-base md:text-lg mb-8 leading-relaxed opacity-90">
          There are vivid, unique and sometimes, even revolutionary ideas on a basis of our work.
          It is a very foundation of each and every project, we always score our goals. Our raison
          d'etre is to master the best image solutions in the industry, and we solve all our tasks.
          There are a lot of major brands among our clients, and each of them is satisfied with our
          partnership.
        </p>

        <div>
          <Link to={"/about"}>
            <button className="px-8 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold shadow-md transition-all duration-300 flex items-center gap-2 rounded-sm">
              View More <ArrowRight size={18} />
            </button>
          </Link>
        </div>

      </div>

    </section>
  );
};

export default ImaginationSection;