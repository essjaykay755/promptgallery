import React, { useState } from 'react';
import { X, Copy, Heart, Share2, Download, Check, Sparkles } from 'lucide-react';
import { Prompt } from '../types';
import Button from './Button';

interface PromptModalProps {
  prompt: Prompt | null;
  isOpen: boolean;
  onClose: () => void;
}

const PromptModal: React.FC<PromptModalProps> = ({ prompt, isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !prompt) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt.promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-[60] overflow-y-auto bg-dark-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in"
      onClick={handleBackdropClick}
    >
      <div className="relative w-full max-w-6xl bg-white dark:bg-dark-900 rounded-[2rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row max-h-[90vh] ring-1 ring-white/10 animate-scale-in">
        
        {/* Close Button (Absolute) */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-xl transition-colors"
        >
          <X size={20} />
        </button>

        {/* Image Section */}
        <div className="w-full lg:w-3/5 bg-gray-100 dark:bg-dark-950 flex items-center justify-center relative group p-4 lg:p-0">
           {/* Checkered pattern for transparent images (optional polish) */}
           <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay pointer-events-none"></div>
           
           <img 
            src={prompt.imageUrl} 
            alt={prompt.title} 
            className="w-full h-full max-h-[50vh] lg:max-h-[90vh] object-contain shadow-xl"
          />
          <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button variant="glass" size="sm" icon={<Download size={16}/>}>Download HD</Button>
          </div>
        </div>

        {/* Details Section */}
        <div className="w-full lg:w-2/5 p-6 md:p-10 overflow-y-auto no-scrollbar bg-white dark:bg-dark-900 flex flex-col border-l border-transparent dark:border-dark-800">
          
          <div className="flex items-start justify-between mb-8">
             <div className="flex items-center space-x-4">
               <div className="relative">
                 <img src={prompt.author.avatar} alt={prompt.author.name} className="w-12 h-12 rounded-full ring-2 ring-gray-100 dark:ring-dark-700" />
                 <div className="absolute -bottom-1 -right-1 bg-brand-500 rounded-full p-0.5 border-2 border-white dark:border-dark-900">
                    <Sparkles size={10} className="text-white" />
                 </div>
               </div>
               <div>
                 <h3 className="font-bold text-xl text-gray-900 dark:text-white leading-tight">{prompt.title}</h3>
                 <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 hover:text-brand-600 dark:hover:text-brand-400 cursor-pointer transition-colors">@{prompt.author.name}</p>
               </div>
             </div>
          </div>

          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Prompt</span>
              <button 
                onClick={handleCopy}
                className={`text-xs font-medium flex items-center space-x-1.5 px-2 py-1 rounded-md transition-colors ${copied ? 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400' : 'bg-brand-50 text-brand-600 dark:bg-brand-900/20 dark:text-brand-400 hover:bg-brand-100'}`}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <div className="relative group">
                <div className="bg-gray-50 dark:bg-dark-800 rounded-2xl p-5 border border-gray-100 dark:border-dark-700 text-gray-700 dark:text-gray-200 text-sm leading-relaxed font-mono selection:bg-brand-200 dark:selection:bg-brand-900">
                {prompt.promptText}
                </div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider block mb-3">Tags</span>
              <div className="flex flex-wrap gap-2">
                {prompt.tags.map(tag => (
                  <span key={tag} className="px-3 py-1.5 bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-700 text-gray-600 dark:text-gray-300 rounded-full text-sm hover:border-brand-400 dark:hover:border-brand-600 hover:text-brand-600 dark:hover:text-brand-400 cursor-pointer transition-colors">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div className="bg-gray-50 dark:bg-dark-800 p-4 rounded-xl border border-gray-100 dark:border-dark-700">
                  <span className="block text-xs text-gray-500 mb-1">Model</span>
                  <div className="font-semibold text-gray-900 dark:text-white flex items-center">
                    <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                    {prompt.model}
                  </div>
               </div>
               <div className="bg-gray-50 dark:bg-dark-800 p-4 rounded-xl border border-gray-100 dark:border-dark-700">
                  <span className="block text-xs text-gray-500 mb-1">Dimensions</span>
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {prompt.aspectRatio}
                  </div>
               </div>
            </div>
          </div>

          <div className="mt-auto pt-8 flex gap-4">
            <Button className="flex-1 justify-center py-3.5 text-base shadow-brand-500/25">
              Remix this Prompt
            </Button>
             <div className="flex gap-2">
               <button className="p-3.5 rounded-xl border border-gray-200 dark:border-dark-700 text-gray-500 hover:text-pink-500 hover:border-pink-200 hover:bg-pink-50 dark:hover:bg-dark-800 transition-all">
                 <Heart size={20} />
               </button>
               <button className="p-3.5 rounded-xl border border-gray-200 dark:border-dark-700 text-gray-500 hover:text-blue-500 hover:border-blue-200 hover:bg-blue-50 dark:hover:bg-dark-800 transition-all">
                 <Share2 size={20} />
               </button>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PromptModal;