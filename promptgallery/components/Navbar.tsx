
import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, Upload, Github, LogOut, User as UserIcon, Settings, ChevronDown } from 'lucide-react';
import { Theme, User } from '../types';
import Button from './Button';

interface NavbarProps {
  theme: Theme;
  toggleTheme: () => void;
  onSubmitClick: () => void;
  onLogin: () => void;
  onSignup: () => void;
  onLogout: () => void;
  onNavigate: (view: 'home' | 'profile') => void;
  user: User | null;
}

const Navbar: React.FC<NavbarProps> = ({ 
  theme, 
  toggleTheme, 
  onSubmitClick,
  onLogin,
  onSignup,
  onLogout,
  onNavigate,
  user
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (view: 'home' | 'profile') => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
    setIsProfileOpen(false);
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 border-b flex items-center transition-colors duration-300 ${
      isScrolled 
        ? 'bg-white/80 dark:bg-dark-900/80 backdrop-blur-xl border-gray-200 dark:border-dark-700 h-16 shadow-sm' 
        : 'bg-transparent border-transparent h-20'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center flex-shrink-0 cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center mr-3 shadow-lg shadow-brand-600/20 group-hover:scale-105 transition-transform duration-300">
               <span className="text-white font-bold text-xl">P</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white">PromptGallery</span>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-2">
            <button 
              onClick={toggleTheme} 
              className="p-2.5 rounded-xl text-gray-500 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-dark-800 transition-all mr-1"
            >
              {theme === Theme.LIGHT ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            
            <a href="#" className="p-2.5 rounded-xl text-gray-500 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-dark-800 transition-all mr-2">
               <Github size={20} />
            </a>

            {!user ? (
              <>
                <Button variant="ghost" onClick={onLogin} className="text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-800">
                  Log In
                </Button>
                
                <Button variant="secondary" onClick={onSignup} className="hidden lg:inline-flex">
                  Sign Up
                </Button>
              </>
            ) : (
              <div className="relative ml-2">
                 <button 
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    onBlur={() => setTimeout(() => setIsProfileOpen(false), 200)}
                    className="flex items-center gap-2 p-1 pl-2 pr-3 rounded-full border border-transparent hover:border-gray-200 dark:hover:border-dark-700 hover:bg-gray-50 dark:hover:bg-dark-800 transition-all"
                 >
                    <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full border border-gray-200 dark:border-dark-600" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200 max-w-[100px] truncate">{user.name}</span>
                    <ChevronDown size={14} className="text-gray-500" />
                 </button>

                 {/* Dropdown */}
                 {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-dark-900 rounded-xl shadow-xl border border-gray-100 dark:border-dark-700 py-1 animate-slide-down overflow-hidden">
                       <div className="px-4 py-3 border-b border-gray-100 dark:border-dark-700">
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{user.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
                       </div>
                       <button 
                          onClick={() => handleNavClick('profile')}
                          className="w-full flex items-center px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-800"
                       >
                          <UserIcon size={16} className="mr-2" /> Profile
                       </button>
                       <a href="#" className="flex items-center px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-800">
                          <Settings size={16} className="mr-2" /> Settings
                       </a>
                       <button onClick={onLogout} className="w-full flex items-center px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10">
                          <LogOut size={16} className="mr-2" /> Log Out
                       </button>
                    </div>
                 )}
              </div>
            )}

            {!user && <div className="h-6 w-px bg-gray-200 dark:bg-dark-700 mx-2"></div>}
            
            <Button onClick={onSubmitClick} icon={<Upload size={18} strokeWidth={2.5}/>} className="shadow-brand-600/25 ml-2">
              Submit
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button 
                onClick={toggleTheme} 
                className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-dark-800"
            >
              {theme === Theme.LIGHT ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-gray-500 hover:text-gray-900 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-800"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 dark:bg-dark-900/95 backdrop-blur-xl border-b border-gray-200 dark:border-dark-700 shadow-xl p-4 flex flex-col space-y-4 animate-slide-down">
            {user && (
               <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-dark-800 rounded-xl">
                  <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
                  <div className="flex-1 min-w-0">
                     <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{user.name}</p>
                     <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
                  </div>
               </div>
            )}

            <Button onClick={onSubmitClick} className="w-full justify-center">Submit Prompt</Button>
            
            {!user ? (
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" onClick={onLogin} className="w-full justify-center">Log In</Button>
                <Button variant="primary" onClick={onSignup} className="w-full justify-center bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 shadow-none">Sign Up</Button>
              </div>
            ) : (
              <div className="space-y-2">
                  <button 
                    onClick={() => handleNavClick('profile')}
                    className="flex items-center w-full px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-800 rounded-lg"
                  >
                      <UserIcon size={18} className="mr-3"/> Profile
                  </button>
                  <button className="flex items-center w-full px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-800 rounded-lg">
                      <Settings size={18} className="mr-3"/> Settings
                  </button>
                  <button onClick={onLogout} className="flex items-center w-full px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg">
                      <LogOut size={18} className="mr-3"/> Log Out
                  </button>
              </div>
            )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
