import React, { useState } from 'react';
import { Heart, Copy, Share2 } from 'lucide-react';
import { Prompt } from '../types';

interface PromptCardProps {
  prompt: Prompt;
  onClick: (prompt: Prompt) => void;
}

const PromptCard: React.FC<PromptCardProps> = ({ prompt, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [copied, setCopied] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(prompt.promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    // In a real app, this would open a share dialog or copy link
    navigator.clipboard.writeText(window.location.href);
    alert('Link copied to clipboard!');
  };

  return (
    <div 
      className="relative mb-6 break-inside-avoid group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onClick(prompt)}
    >
      <div className="relative overflow-hidden rounded-[2rem] bg-gray-100 dark:bg-dark-800 shadow-sm hover:shadow-2xl transition-all duration-500 ease-out transform hover:-translate-y-2 border border-transparent dark:border-dark-700 group-hover:border-gray-200 dark:group-hover:border-dark-600">
        
        {/* Skeleton Loader */}
        {!imageLoaded && (
          <div className="absolute inset-0 skeleton z-10" />
        )}

        <img 
          src={prompt.imageUrl} 
          alt={prompt.title} 
          className={`w-full h-auto object-cover transition-all duration-1000 group-hover:scale-110 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
        />
        
        {/* Modern Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/90 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          
          {/* Top Actions */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-75 transform translate-x-4 group-hover:translate-x-0">
             <button 
                onClick={handleCopy}
                className={`p-3 rounded-2xl backdrop-blur-xl transition-all shadow-lg ${copied ? 'bg-brand-500 text-white' : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'}`}
                title="Copy Prompt"
              >
                {copied ? <span className="font-bold text-[10px] tracking-tighter">COPIED</span> : <Copy size={18} />}
              </button>
              <button 
                onClick={handleShare}
                className="p-3 rounded-2xl backdrop-blur-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all shadow-lg"
                title="Share"
              >
                <Share2 size={18} />
              </button>
          </div>

          <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-y-4 group-hover:translate-y-0">
             <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-bold text-white tracking-widest uppercase">
                {prompt.model.split(' ')[0]}
             </span>
          </div>

          {/* Bottom Info */}
          <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <h3 className="text-white font-bold text-xl leading-tight mb-4 drop-shadow-lg line-clamp-2">{prompt.title}</h3>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white/50 shadow-inner">
                    <img src={prompt.author.avatar} alt={prompt.author.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col">
                    <span className="text-white text-xs font-bold">@{prompt.author.name}</span>
                    <span className="text-gray-400 text-[10px] uppercase tracking-wider">{prompt.createdAt}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-xl px-4 py-2 rounded-2xl border border-white/20 shadow-lg group/heart">
                 <Heart size={16} className={`transition-all duration-300 ${isHovered ? "text-pink-500 fill-pink-500 scale-110" : "text-white"}`} />
                 <span className="text-sm font-bold text-white">{prompt.likes.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromptCard;