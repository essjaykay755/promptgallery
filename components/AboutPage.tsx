import React from 'react';
import { Sparkles, Users, Zap, Globe } from 'lucide-react';

const AboutPage: React.FC = () => {
    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            
            {/* Hero Section */}
            <div className="text-center mb-20">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/30 mb-8 transform rotate-6">
                    <span className="font-bold text-3xl">P</span>
                </div>
                <h1 className="text-5xl font-black text-gray-900 dark:text-white mb-6">Redefining AI Creativity.</h1>
                <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                    PromptGallery is the world's premier destination for AI artists, creators, and prompt engineers to discover, share, and collaborate.
                </p>
            </div>

            {/* Mission Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
                <div className="p-8 rounded-3xl bg-white dark:bg-dark-800 border border-gray-100 dark:border-dark-700 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                        <Users size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Community First</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        We believe in the power of shared knowledge. Our platform is built to foster collaboration and help creators learn from one another.
                    </p>
                </div>
                <div className="p-8 rounded-3xl bg-white dark:bg-dark-800 border border-gray-100 dark:border-dark-700 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-xl flex items-center justify-center mb-6">
                        <Sparkles size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Quality Curation</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        Every prompt in our gallery is curated to ensure high-quality results. We feature the best works to inspire your next masterpiece.
                    </p>
                </div>
                <div className="p-8 rounded-3xl bg-white dark:bg-dark-800 border border-gray-100 dark:border-dark-700 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 text-amber-600 rounded-xl flex items-center justify-center mb-6">
                        <Zap size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Innovation Driven</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        We're constantly evolving with the AI landscape. From Stable Diffusion to Midjourney, we support the latest tools and models.
                    </p>
                </div>
                <div className="p-8 rounded-3xl bg-white dark:bg-dark-800 border border-gray-100 dark:border-dark-700 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-xl flex items-center justify-center mb-6">
                        <Globe size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Global Reach</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                         Creativity knows no borders. Our diverse community spans across the globe, bringing unique perspectives to AI art.
                    </p>
                </div>
            </div>

            {/* Team/Story Section */}
            <div className="text-center bg-gray-50 dark:bg-dark-900 rounded-[2.5rem] p-12 mb-12">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Our Story</h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed mb-8">
                    Started in 2024, PromptGallery was born from a simple idea: that AI art shouldn't be a solitary pursuit. 
                    What began as a small Discord server has grown into the web's largest repository of high-quality AI prompts. 
                    We are a team of designers, engineers, and artists passionate about the future of creative expression.
                </p>
            </div>

        </div>
    );
};

export default AboutPage;
