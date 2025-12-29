import React, { useState } from 'react';
import { Heart, Copy, Maximize2 } from 'lucide-react';
import { Prompt } from '../types';

interface PromptCardProps {
  prompt: Prompt;
  onClick: (prompt: Prompt) => void;
}

const PromptCard: React.FC<PromptCardProps> = ({ prompt, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(prompt.promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      className="relative mb-6 break-inside-avoid group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onClick(prompt)}
    >
      <div className="relative overflow-hidden rounded-2xl bg-gray-100 dark:bg-dark-800 shadow-sm hover:shadow-2xl transition-all duration-500 ease-out transform hover:-translate-y-1 border border-transparent dark:border-dark-700 group-hover:border-gray-200 dark:group-hover:border-dark-600">
        <img 
          src={prompt.imageUrl} 
          alt={prompt.title} 
          className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Modern Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-b from-black/0 via-black/0 to-black/80 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0 md:opacity-0'}`}>
          {/* Top Actions */}
          <div className="absolute top-3 right-3 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75 transform translate-y-[-10px] group-hover:translate-y-0">
             <button 
                onClick={handleCopy}
                className={`p-2.5 rounded-full backdrop-blur-md transition-all ${copied ? 'bg-green-500 text-white' : 'bg-white/10 hover:bg-white/20 text-white'}`}
                title="Copy Prompt"
              >
                {copied ? <span className="font-bold text-[10px]">COPIED</span> : <Copy size={16} />}
              </button>
          </div>

          {/* Bottom Info */}
          <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <h3 className="text-white font-bold text-lg leading-tight mb-2 drop-shadow-md line-clamp-1">{prompt.title}</h3>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 rounded-full overflow-hidden border border-white/30">
                    <img src={prompt.author.avatar} alt={prompt.author.name} className="w-full h-full object-cover" />
                </div>
                <span className="text-gray-200 text-xs font-medium backdrop-blur-sm px-2 py-0.5 rounded-full bg-black/20">@{prompt.author.name}</span>
              </div>
              
              <div className="flex items-center space-x-1.5 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                 <Heart size={14} className={`transition-colors ${isHovered ? "text-pink-500 fill-pink-500" : "text-white"}`} />
                 <span className="text-xs font-semibold text-white">{prompt.likes}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromptCard;