
import React, { useState } from 'react';
import { User, Prompt } from '../types';
import PromptCard from './PromptCard';
import Button from './Button';
import { Settings, Share2, MapPin, Calendar, Grid, Heart, Bookmark, Edit3 } from 'lucide-react';

interface ProfilePageProps {
  user: User;
  prompts: Prompt[];
  onPromptClick: (prompt: Prompt) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ user, prompts, onPromptClick }) => {
  const [activeTab, setActiveTab] = useState<'created' | 'liked' | 'collections'>('created');

  // Filter prompts based on active tab
  // Note: In a real app, this would query the backend. Here we simulate.
  const userPrompts = prompts.filter(p => p.author.name === user.name || p.author.name === 'You' || p.author.name === 'Anonymous');
  const likedPrompts = prompts.filter((_, i) => i % 3 === 0); // Mock liked prompts
  
  const displayPrompts = activeTab === 'created' ? userPrompts : activeTab === 'liked' ? likedPrompts : [];

  return (
    <div className="min-h-screen pb-20 animate-fade-in">
      {/* Cover Image */}
      <div className="h-64 md:h-80 w-full relative overflow-hidden bg-gray-200 dark:bg-dark-800">
         <div className="absolute inset-0 bg-gradient-to-r from-brand-900 to-secondary-900 opacity-80"></div>
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
         
         {/* Animated Background Blobs */}
         <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
             <div className="absolute top-[-50%] left-[20%] w-[500px] h-[500px] bg-brand-500/30 rounded-full blur-[100px] animate-blob"></div>
             <div className="absolute bottom-[-50%] right-[20%] w-[400px] h-[400px] bg-secondary-500/30 rounded-full blur-[100px] animate-blob animation-delay-2000"></div>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-24 mb-8 flex flex-col md:flex-row items-end md:items-end gap-6">
          
          {/* Avatar */}
          <div className="relative group">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full p-1.5 bg-white dark:bg-dark-900 ring-1 ring-gray-100 dark:ring-dark-700 shadow-xl">
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-full h-full rounded-full object-cover bg-gray-100 dark:bg-dark-800"
              />
            </div>
            <button className="absolute bottom-2 right-2 p-2 bg-brand-600 text-white rounded-full shadow-lg hover:bg-brand-700 transition-colors opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 duration-200">
               <Edit3 size={16} />
            </button>
          </div>

          {/* User Info */}
          <div className="flex-1 pb-2 md:pb-4 text-center md:text-left">
             <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{user.name}</h1>
             <p className="text-gray-500 dark:text-gray-400 font-medium">@{user.name.toLowerCase().replace(/\s+/g, '')}</p>
             
             <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-3 text-sm text-gray-600 dark:text-gray-400">
                <span className="flex items-center gap-1.5"><MapPin size={14} /> Creative Universe</span>
                <span className="flex items-center gap-1.5"><Calendar size={14} /> Joined November 2024</span>
             </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pb-4 w-full md:w-auto justify-center md:justify-end">
             <Button variant="secondary" icon={<Settings size={18}/>}>Edit Profile</Button>
             <Button variant="outline" className="px-3"><Share2 size={18}/></Button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="flex gap-8 mb-10 border-b border-gray-200 dark:border-dark-700 pb-8 justify-center md:justify-start">
           <div className="text-center md:text-left">
              <span className="block text-2xl font-bold text-gray-900 dark:text-white">{userPrompts.length}</span>
              <span className="text-sm text-gray-500 dark:text-gray-400">Prompts</span>
           </div>
           <div className="text-center md:text-left">
              <span className="block text-2xl font-bold text-gray-900 dark:text-white">{124}</span>
              <span className="text-sm text-gray-500 dark:text-gray-400">Followers</span>
           </div>
           <div className="text-center md:text-left">
              <span className="block text-2xl font-bold text-gray-900 dark:text-white">{892}</span>
              <span className="text-sm text-gray-500 dark:text-gray-400">Following</span>
           </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center space-x-1 mb-8 bg-gray-100/50 dark:bg-dark-800/50 p-1 rounded-xl w-full md:w-fit">
           <button 
             onClick={() => setActiveTab('created')}
             className={`flex-1 md:flex-none flex items-center justify-center px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${activeTab === 'created' ? 'bg-white dark:bg-dark-700 text-brand-600 dark:text-white shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
           >
             <Grid size={16} className="mr-2" /> Created
           </button>
           <button 
             onClick={() => setActiveTab('liked')}
             className={`flex-1 md:flex-none flex items-center justify-center px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${activeTab === 'liked' ? 'bg-white dark:bg-dark-700 text-pink-500 dark:text-pink-400 shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
           >
             <Heart size={16} className="mr-2" /> Liked
           </button>
           <button 
             onClick={() => setActiveTab('collections')}
             className={`flex-1 md:flex-none flex items-center justify-center px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${activeTab === 'collections' ? 'bg-white dark:bg-dark-700 text-brand-500 dark:text-brand-400 shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
           >
             <Bookmark size={16} className="mr-2" /> Collections
           </button>
        </div>

        {/* Content Grid */}
        {activeTab === 'collections' ? (
             <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-gray-200 dark:border-dark-700 rounded-3xl bg-gray-50/50 dark:bg-dark-800/30">
                <div className="w-16 h-16 bg-gray-100 dark:bg-dark-700 rounded-full flex items-center justify-center mb-4 text-gray-400">
                    <Bookmark size={24} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">No collections yet</h3>
                <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto mb-6">Organize your favorite prompts into collections to inspire your next project.</p>
                <Button>Create Collection</Button>
             </div>
        ) : displayPrompts.length > 0 ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6 pb-20">
            {displayPrompts.map(prompt => (
              <PromptCard 
                key={prompt.id} 
                prompt={prompt} 
                onClick={onPromptClick} 
              />
            ))}
          </div>
        ) : (
           <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-gray-200 dark:border-dark-700 rounded-3xl bg-gray-50/50 dark:bg-dark-800/30">
              <div className="w-16 h-16 bg-gray-100 dark:bg-dark-700 rounded-full flex items-center justify-center mb-4 text-gray-400">
                  {activeTab === 'created' ? <Grid size={24} /> : <Heart size={24} />}
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                 {activeTab === 'created' ? 'No prompts submitted yet' : 'No liked prompts yet'}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto mb-6">
                 {activeTab === 'created' ? 'Submit your first prompt to the library and show off your creations.' : 'Explore the community and like prompts to save them here.'}
              </p>
           </div>
        )}

      </div>
    </div>
  );
};

export default ProfilePage;
