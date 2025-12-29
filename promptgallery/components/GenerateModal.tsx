import React, { useState } from 'react';
import { X, Sparkles, AlertCircle, Loader2 } from 'lucide-react';
import Button from './Button';
import { generateImageFromPrompt } from '../services/geminiService';
import { Prompt, User } from '../types';

interface GenerateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImageGenerated: (prompt: Prompt) => void;
  user: User | null;
}

const GenerateModal: React.FC<GenerateModalProps> = ({ isOpen, onClose, onImageGenerated, user }) => {
  const [promptText, setPromptText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleGenerate = async () => {
    if (!promptText.trim()) return;

    setLoading(true);
    setError('');

    try {
      const imageUrl = await generateImageFromPrompt(promptText);
      
      const newPrompt: Prompt = {
        id: Date.now().toString(),
        title: promptText.slice(0, 30) + (promptText.length > 30 ? '...' : ''),
        promptText: promptText,
        imageUrl: imageUrl,
        author: {
            name: user ? user.name : "You",
            avatar: user ? user.avatar : "https://picsum.photos/50/50?random=999"
        },
        tags: ["generated", "gemini"],
        likes: 0,
        model: "Gemini 2.5 Flash",
        aspectRatio: "1:1",
        createdAt: new Date().toISOString().split('T')[0]
      };

      onImageGenerated(newPrompt);
      onClose();
      setPromptText('');
    } catch (err) {
      setError('Failed to generate image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="relative w-full max-w-lg bg-white dark:bg-dark-900 rounded-3xl shadow-2xl p-6 md:p-8 animate-scale-in">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        <div className="mb-6 text-center">
            <div className="mx-auto w-12 h-12 bg-brand-100 dark:bg-brand-900/30 rounded-full flex items-center justify-center mb-4">
                <Sparkles className="text-brand-600 dark:text-brand-400" size={24} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Create with Gemini</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Describe your imagination and let AI bring it to life.</p>
        </div>

        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Prompt</label>
                <textarea 
                    value={promptText}
                    onChange={(e) => setPromptText(e.target.value)}
                    className="w-full p-4 rounded-xl border border-gray-200 dark:border-dark-700 bg-gray-50 dark:bg-dark-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:outline-none min-h-[120px] resize-none"
                    placeholder="A futuristic city made of crystal, golden hour lighting..."
                />
            </div>

            {error && (
                <div className="flex items-center space-x-2 text-red-500 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-lg animate-slide-down">
                    <AlertCircle size={16} />
                    <span>{error}</span>
                </div>
            )}

            <Button 
                onClick={handleGenerate} 
                className="w-full justify-center py-3 mt-4"
                disabled={loading || !promptText.trim()}
            >
                {loading ? (
                    <>
                        <Loader2 className="animate-spin mr-2" size={20} />
                        Generating...
                    </>
                ) : 'Generate Art'}
            </Button>
            
            <p className="text-xs text-center text-gray-400 mt-4">
                Powered by Google Gemini 2.5 Flash Image Model.
            </p>
        </div>
      </div>
    </div>
  );
};

export default GenerateModal;