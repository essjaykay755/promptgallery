
import React from 'react';
import { Search, Sparkles } from 'lucide-react';

interface HeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const Hero: React.FC<HeroProps> = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="relative pt-52 pb-12 sm:pt-68 sm:pb-24 overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {/* Moving Grid */}
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
               style={{
                   backgroundImage: `linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(90deg, #6366f1 1px, transparent 1px)`,
                   backgroundSize: '40px 40px',
               }}>
             <div className="absolute inset-0 animate-grid"></div>
          </div>
          
          {/* Gradient Mesh / Blobs with Float Animation */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl opacity-40 dark:opacity-20">
            <div className="absolute top-[-10%] left-[10%] w-[500px] h-[500px] bg-brand-500/30 rounded-full blur-[100px] animate-float"></div>
            <div className="absolute top-[20%] right-[0%] w-[400px] h-[400px] bg-secondary-500/30 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }}></div>
            <div className="absolute bottom-[0%] left-[20%] w-[600px] h-[600px] bg-indigo-500/20 rounded-full blur-[120px] animate-float" style={{ animationDelay: '4s' }}></div>
          </div>

          {/* Noise Overlay */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 dark:brightness-50 mix-blend-overlay"></div>
          
          {/* Fade out bottom */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-gray-50 via-gray-50/0 to-transparent dark:from-dark-900 dark:via-dark-900/0"></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        
        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 backdrop-blur-md text-sm font-medium text-gray-600 dark:text-gray-300 mb-8 shadow-sm">
          <Sparkles size={14} className="text-brand-500 mr-2" />
          <span>Join the largest AI art community</span>
        </div>
        
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight text-gray-900 dark:text-white mb-8 leading-[0.9] lg:px-4">
          The prompt library for <br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-brand-600 via-brand-400 to-secondary-500 bg-clip-text text-transparent relative inline-block pb-2">
             AI Creators
             <svg className="absolute w-full h-4 -bottom-1 left-0 text-secondary-300 dark:text-secondary-800 -z-10 opacity-50" viewBox="0 0 100 10" preserveAspectRatio="none">
               <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="10" fill="none" />
             </svg>
          </span>
        </h1>
        
        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
          Explore millions of AI generated images and prompts. <br className="hidden md:block"/>
          Search, collect, and remix the best ideas from the community.
        </p>

        {/* Big Search Bar */}
        <div className="mt-12 max-w-3xl mx-auto relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-600 to-secondary-500 rounded-3xl opacity-20 group-hover:opacity-60 transition duration-700 blur-2xl group-focus-within:opacity-80"></div>
            <div className="relative flex items-center bg-white dark:bg-dark-900/80 backdrop-blur-2xl rounded-2xl shadow-2xl dark:shadow-black/70 overflow-hidden border border-gray-100 dark:border-white/10 transition-all focus-within:ring-2 focus-within:ring-brand-500/50 duration-300">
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
