
import React from 'react';
import { Search, Sparkles } from 'lucide-react';

interface HeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const Hero: React.FC<HeroProps> = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="relative pt-32 pb-12 sm:pt-48 sm:pb-24 overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl opacity-40 dark:opacity-20">
            <div className="absolute top-[10%] left-[10%] w-[300px] h-[300px] bg-brand-400/30 rounded-full blur-[100px] animate-blob"></div>
            <div className="absolute top-[20%] right-[10%] w-[250px] h-[250px] bg-secondary-400/30 rounded-full blur-[100px] animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-[20%] left-[30%] w-[350px] h-[350px] bg-brand-300/20 rounded-full blur-[100px] animate-blob animation-delay-4000"></div>
          </div>
          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 dark:brightness-50 mix-blend-overlay"></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        
        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 backdrop-blur-md text-sm font-medium text-gray-600 dark:text-gray-300 mb-8 shadow-sm">
          <Sparkles size={14} className="text-brand-500 mr-2" />
          <span>Join the largest AI art community</span>
        </div>
        
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 leading-[1.1]">
          The prompt library for <br className="hidden sm:block" />
          <span className="text-brand-600 dark:text-brand-500 relative inline-block">
             AI Creators
             <svg className="absolute w-full h-3 -bottom-1 left-0 text-secondary-200 dark:text-secondary-900 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
               <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
             </svg>
          </span>
        </h1>
        
        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
          Explore millions of AI generated images and prompts. <br className="hidden md:block"/>
          Search, collect, and remix the best ideas from the community.
        </p>

        {/* Big Search Bar */}
        <div className="mt-10 max-w-2xl mx-auto relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-600 to-secondary-500 rounded-2xl opacity-20 group-hover:opacity-40 transition duration-500 blur-lg"></div>
            <div className="relative flex items-center bg-white dark:bg-dark-800 rounded-2xl shadow-xl dark:shadow-black/50 overflow-hidden border border-gray-100 dark:border-dark-700 transition-transform focus-within:scale-[1.01] duration-200">
                <div className="pl-6 text-gray-400">
                    <Search size={24} />
                </div>
                <input 
                    type="text"
                    className="w-full py-5 px-4 text-lg text-gray-900 dark:text-white bg-transparent outline-none placeholder-gray-400"
                    placeholder="Search for 'cyberpunk city' or 'watercolor cat'..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
        </div>

        {/* Categories/Tags quick links */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
            {['Portrait', 'Anime', 'Landscape', 'Surreal', 'Logo', 'Architecture'].map((tag) => (
                <button 
                    key={tag}
                    onClick={() => setSearchQuery(tag)}
                    className="px-4 py-1.5 rounded-full text-sm font-medium bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-700 text-gray-600 dark:text-gray-300 hover:border-brand-300 dark:hover:border-brand-700 hover:text-brand-600 dark:hover:text-brand-400 transition-colors shadow-sm"
                >
                    {tag}
                </button>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
