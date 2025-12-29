"use client";

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PromptCard from '@/components/PromptCard';
import PromptModal from '@/components/PromptModal';
import SubmitModal from '@/components/SubmitModal';
import AuthModal from '@/components/AuthModal';
import ProfilePage from '@/components/ProfilePage';
import { MOCK_PROMPTS } from '@/constants';
import { Prompt, Theme, User } from '@/types';
import { SlidersHorizontal, ArrowUpRight, Search, ArrowUp, Twitter, Github, Instagram, ArrowRight, Globe } from 'lucide-react';
import Button from '@/components/Button';

export default function Home() {
  const [theme, setTheme] = useState<Theme>(Theme.LIGHT);
  const [mounted, setMounted] = useState(false);
  
  const [prompts, setPrompts] = useState<Prompt[]>(MOCK_PROMPTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Navigation State
  const [currentView, setCurrentView] = useState<'home' | 'profile'>('home');

  // Auth State
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');

  const filters = ['All', 'Photorealistic', 'Anime', '3D Render', 'Minimalist', 'Abstract', 'Cyberpunk', 'Vector', 'Oil Painting'];

  // Initialize theme and mounted state
  useEffect(() => {
    setMounted(true);
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setTheme(Theme.DARK);
    }
  }, []);

  // Theme Toggle Effect
  useEffect(() => {
    if (!mounted) return;
    if (theme === Theme.DARK) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme, mounted]);

  // Back to Top Visibility Effect
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === Theme.LIGHT ? Theme.DARK : Theme.LIGHT);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view: 'home' | 'profile') => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoginOpen = () => {
    setAuthView('login');
    setIsAuthModalOpen(true);
  };

  const handleSignupOpen = () => {
    setAuthView('signup');
    setIsAuthModalOpen(true);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('home');
  };

  const handleAuthSuccess = (userData: User) => {
    setUser(userData);
  };

  const filteredPrompts = prompts.filter(prompt => {
    const matchesSearch = 
      prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      prompt.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedFilter === 'All' || prompt.tags.some(tag => tag.toLowerCase() === selectedFilter.toLowerCase()) || prompt.title.toLowerCase().includes(selectedFilter.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  const handlePromptSubmitted = (newPrompt: Prompt) => {
    setPrompts([newPrompt, ...prompts]);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-dark-900 transition-colors duration-300">
      <Navbar 
        theme={theme} 
        toggleTheme={toggleTheme} 
        onSubmitClick={() => setIsSubmitModalOpen(true)}
        onLogin={handleLoginOpen}
        onSignup={handleSignupOpen}
        onLogout={handleLogout}
        onNavigate={handleNavigate}
        user={user}
      />

      <main className="flex-grow pt-20">
        {currentView === 'home' && (
          <>
            <Hero searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            
            {/* Filters Sticky Header */}
            <div className="sticky top-16 -mt-px z-40 bg-gray-50/90 dark:bg-dark-900/90 backdrop-blur-xl border-b border-gray-200 dark:border-dark-700 py-3 shadow-sm">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                <div className="flex space-x-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0 mask-linear-fade">
                    {filters.map(filter => (
                        <button
                            key={filter}
                            onClick={() => setSelectedFilter(filter)}
                            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 border ${
                                selectedFilter === filter
                                    ? 'bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-900 dark:border-white shadow-md'
                                    : 'bg-transparent text-gray-600 border-transparent hover:bg-gray-200 dark:text-gray-400 dark:hover:bg-dark-700 hover:text-gray-900 dark:hover:text-white'
                            }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
                
                <div className="hidden md:flex items-center ml-4 pl-4 border-l border-gray-300 dark:border-dark-700 shrink-0">
                    <button className="flex items-center px-3 py-1.5 text-sm font-medium text-gray-600 dark:text-gray-300 bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-700 rounded-lg hover:border-brand-500 dark:hover:border-brand-500 transition-colors">
                        <SlidersHorizontal size={14} className="mr-2" />
                        Filters
                    </button>
                </div>
              </div>
            </div>

            {/* Main Masonry Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {filteredPrompts.length > 0 ? (
                <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6 pb-20">
                  {filteredPrompts.map(prompt => (
                    <PromptCard 
                      key={prompt.id} 
                      prompt={prompt} 
                      onClick={setSelectedPrompt} 
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-32 text-center">
                    <div className="w-24 h-24 bg-gray-100 dark:bg-dark-800 rounded-full flex items-center justify-center mb-6">
                        <Search size={40} className="text-gray-400 dark:text-dark-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No prompts found</h3>
                    <p className="text-gray-500 dark:text-gray-400 max-w-md">We couldn&apos;t find any prompts matching &quot;{searchQuery}&quot;. Try a different keyword or check the spelling.</p>
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="mt-6 text-brand-600 dark:text-brand-500 font-medium hover:underline flex items-center"
                    >
                      Clear search <ArrowUpRight size={16} className="ml-1"/>
                    </button>
                </div>
              )}
            </div>
          </>
        )}

        {currentView === 'profile' && user && (
           <ProfilePage 
             user={user} 
             prompts={prompts} 
             onPromptClick={setSelectedPrompt} 
           />
        )}
      </main>

      {/* Modern & Sleek Footer */}
      <footer className="relative bg-white dark:bg-dark-950 pt-32 pb-12 overflow-hidden border-t border-gray-100 dark:border-dark-900">
        
        {/* Large Decorative Text Backdrop */}
        <div className="absolute inset-x-0 bottom-[-2%] flex justify-center pointer-events-none select-none overflow-hidden opacity-[0.03] dark:opacity-[0.04]">
           <h2 className="text-[22vw] font-black tracking-tighter text-gray-900 dark:text-white leading-none whitespace-nowrap">PROMPT GALLERY</h2>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex flex-col items-center mb-32">
              <div className="w-16 h-16 rounded-[1.25rem] bg-brand-600 flex items-center justify-center text-white font-bold text-3xl shadow-2xl shadow-brand-600/30 mb-8 transform hover:rotate-6 transition-transform cursor-pointer">P</div>
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 text-center max-w-2xl tracking-tight leading-tight">
                 Elevate your creative vision with the best AI prompts.
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-lg md:text-xl text-center max-w-xl mb-10 leading-relaxed">
                 Join the elite circle of prompt engineers and artists defining the next era of visual storytelling.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                 {!user ? (
                   <Button size="lg" className="px-10 rounded-full shadow-brand-600/20" onClick={handleSignupOpen}>Join the Community</Button>
                 ) : (
                   <Button size="lg" className="px-10 rounded-full shadow-brand-600/20" onClick={() => setIsSubmitModalOpen(true)}>Share Your Art</Button>
                 )}
                 <Button variant="outline" size="lg" className="px-10 rounded-full border-gray-200 dark:border-dark-800">Explore Collection</Button>
              </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-16 border-t border-gray-100 dark:border-dark-900/50">
             
             {/* Info Column */}
             <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary-500"></div>
                  <span className="font-bold text-xs uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500">Navigation</span>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-3">
                   {['Trending', 'Discover', 'Creators', 'API', 'Docs'].map(item => (
                     <a key={item} href="#" className="text-gray-600 dark:text-gray-400 hover:text-brand-600 dark:hover:text-white transition-colors text-sm font-medium">{item}</a>
                   ))}
                </div>
             </div>

             {/* Social Column */}
             <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary-500"></div>
                  <span className="font-bold text-xs uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500">Connect</span>
                </div>
                <div className="flex items-center gap-6">
                   <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-white transition-all transform hover:-translate-y-1"><Twitter size={20}/></a>
                   <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-white transition-all transform hover:-translate-y-1"><Github size={20}/></a>
                   <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-white transition-all transform hover:-translate-y-1"><Instagram size={20}/></a>
                   <a href="#" className="flex items-center gap-2 group text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-white transition-colors">
                      <span className="text-sm font-medium">Discord</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                   </a>
                </div>
             </div>
          </div>

          <div className="mt-40 pt-10 border-t border-gray-100 dark:border-dark-900/40 flex flex-col sm:flex-row justify-between items-center gap-8 text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-600">
             <div className="flex items-center gap-8">
                <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Privacy</a>
                <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Terms</a>
             </div>
             <p>© 2024 PromptGallery • Designed for the Future</p>
             <div className="flex items-center gap-4">
                <a href="#" className="flex items-center gap-1.5 hover:text-gray-900 dark:hover:text-white transition-colors">
                   <Globe size={14} /> English
                </a>
             </div>
          </div>

        </div>
      </footer>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 p-3 rounded-full bg-brand-600 text-white shadow-lg shadow-brand-600/30 transition-all duration-300 z-50 hover:bg-brand-700 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 ${showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
        aria-label="Back to top"
      >
        <ArrowUp size={24} />
      </button>

      {/* Modals */}
      <PromptModal 
        prompt={selectedPrompt} 
        isOpen={!!selectedPrompt} 
        onClose={() => setSelectedPrompt(null)} 
      />
      
      <SubmitModal 
        isOpen={isSubmitModalOpen} 
        onClose={() => setIsSubmitModalOpen(false)}
        onSubmit={handlePromptSubmitted}
        user={user}
      />

      <AuthModal 
        isOpen={isAuthModalOpen}
        initialView={authView}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />

    </div>
  );
}
