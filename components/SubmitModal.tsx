import React, { useState, useRef } from 'react';
import { X, Upload, Image as ImageIcon, AlertCircle, Loader2, ChevronDown, Sparkles, Wand2 } from 'lucide-react';
import Button from './Button';
import { Prompt, User } from '../types';
import { enhancePrompt, getSuggestedTags } from '../services/geminiService';

const POPULAR_MODELS = [
  'Midjourney v6',
  'Midjourney v5.2',
  'DALL-E 3',
  'Stable Diffusion 3.5',
  'Stable Diffusion XL',
  'Flux.1',
  'Gemini Imagen 3',
  'Adobe Firefly',
  'Leonardo.ai',
  'Other'
];

interface SubmitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (prompt: Prompt) => void;
  user: User | null;
}

const SubmitModal: React.FC<SubmitModalProps> = ({ isOpen, onClose, onSubmit, user }) => {
  const [title, setTitle] = useState('');
  const [promptText, setPromptText] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
  const [customModel, setCustomModel] = useState('');
  const [tags, setTags] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isTagging, setIsTagging] = useState(false);
  const [error, setError] = useState('');
  const [dragActive, setDragActive] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    // Basic validation
    if (!file.type.startsWith('image/')) {
        setError('Please upload a valid image file');
        return;
    }
    
    setError('');
    const reader = new FileReader();
    reader.onload = (e) => {
        if (e.target?.result) {
            setSelectedImage(e.target.result as string);
        }
    };
    reader.readAsDataURL(file);
  };

  const handleEnhancePrompt = async () => {
    if (!promptText.trim()) return;
    setIsEnhancing(true);
    try {
      const enhanced = await enhancePrompt(promptText);
      setPromptText(enhanced);
      // Auto-tag after enhancement
      handleAutoTag(enhanced);
    } catch (err) {
      console.error(err);
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleAutoTag = async (text: string) => {
    if (!text.trim()) return;
    setIsTagging(true);
    try {
      const suggestedTags = await getSuggestedTags(text);
      if (suggestedTags.length > 0) {
        setTags(suggestedTags.join(', '));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsTagging(false);
    }
  };

  const handleSubmit = async () => {
    const finalModel = selectedModel === 'Other' ? customModel : selectedModel;

    if (!selectedImage || !title.trim() || !promptText.trim()) {
      setError('Please provide an image, title, and prompt.');
      return;
    }

    setIsLoading(true);
    
    // Simulate network delay
    setTimeout(() => {
        const newPrompt: Prompt = {
            id: Date.now().toString(),
            title: title,
            promptText: promptText,
            imageUrl: selectedImage,
            author: {
                name: user ? user.name : "Anonymous",
                avatar: user ? user.avatar : "https://picsum.photos/50/50?random=999"
            },
            tags: tags.split(',').map(t => t.trim()).filter(t => t),
            likes: 0,
            model: finalModel || "Unknown Model",
            aspectRatio: "1:1", // In a real app, calculate this from the image
            createdAt: new Date().toISOString().split('T')[0]
        };

        onSubmit(newPrompt);
        setIsLoading(false);
        onClose();
        
        // Reset form
        setTitle('');
        setPromptText('');
        setSelectedModel('');
        setCustomModel('');
        setTags('');
        setSelectedImage(null);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-dark-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
      {/* 
        Changes:
        - Added h-[90vh] on mobile to force height calculation.
        - lg:h-auto and lg:max-h-[90vh] ensures desktop works as before.
      */}
      <div className="relative w-full max-w-5xl bg-white dark:bg-dark-900 rounded-[2rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row h-[90vh] lg:h-auto lg:max-h-[90vh] ring-1 ring-white/10 animate-scale-in">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 bg-white/20 hover:bg-white/40 dark:bg-black/20 dark:hover:bg-black/40 backdrop-blur-md text-gray-700 dark:text-white rounded-full transition-colors"
        >
          <X size={20} />
        </button>

        {/* Left Column: Image Upload Area */}
        {/* 
          Changes:
          - Added h-56 (fixed height) on mobile to prevent taking up too much vertical space.
          - shrink-0 ensures it doesn't get squashed weirdly.
        */}
        <div 
            className={`w-full lg:w-[45%] h-56 lg:h-auto shrink-0 relative flex flex-col transition-colors duration-300 border-b lg:border-b-0 lg:border-r border-gray-100 dark:border-dark-700 ${
                selectedImage ? 'bg-black dark:bg-black' : 'bg-gray-50 dark:bg-dark-950/50'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
        >
            {selectedImage ? (
                <div className="relative w-full h-full lg:min-h-[300px] flex items-center justify-center group bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-opacity-10">
                    <img 
                        src={selectedImage} 
                        alt="Preview" 
                        className="w-full h-full object-contain p-4 lg:p-0" 
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button 
                            onClick={() => fileInputRef.current?.click()}
                            className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-6 py-3 rounded-xl font-medium flex items-center gap-2 hover:bg-white/30 transition-all transform hover:scale-105"
                        >
                            <Upload size={20} /> Replace Image
                        </button>
                    </div>
                </div>
            ) : (
                <div 
                    onClick={() => fileInputRef.current?.click()}
                    className={`flex-1 flex flex-col items-center justify-center p-4 lg:p-8 cursor-pointer border-2 border-dashed m-4 lg:m-6 rounded-3xl transition-all duration-300 ${
                        dragActive 
                        ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-900/10' 
                        : 'border-gray-300 dark:border-dark-600 hover:border-brand-400 dark:hover:border-dark-400 hover:bg-white dark:hover:bg-dark-800/50'
                    }`}
                >
                    <div className="w-12 h-12 lg:w-20 lg:h-20 bg-white dark:bg-dark-800 rounded-2xl shadow-lg shadow-gray-200/50 dark:shadow-none flex items-center justify-center mb-3 lg:mb-6 group-hover:scale-110 transition-transform duration-300">
                        <ImageIcon size={24} className="lg:hidden text-brand-600 dark:text-brand-400" />
                        <ImageIcon size={40} className="hidden lg:block text-brand-600 dark:text-brand-400" />
                    </div>
                    <h3 className="text-lg lg:text-xl font-bold text-gray-900 dark:text-white mb-1 lg:mb-2 text-center">Upload your art</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-center max-w-xs mb-3 lg:mb-6 text-xs lg:text-base">
                        Drag and drop your creation here, or click to browse files.
                    </p>
                    <span className="px-3 py-1.5 lg:px-4 lg:py-2 bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-700 rounded-lg text-xs lg:text-sm font-medium text-gray-700 dark:text-gray-300">
                        Supports JPG, PNG, WEBP
                    </span>
                </div>
            )}
            <input 
                ref={fileInputRef}
                type="file" 
                className="hidden" 
                onChange={handleChange}
                accept="image/*"
            />
        </div>

        {/* Right Column: Form */}
        {/* 
           Changes:
           - Removed h-full and max-h-[60vh] constraints.
           - Added flex-1 and min-h-0. This allows the form container to fill the remaining space defined by the parent flex container and scroll internally without clipping.
        */}
        <div className="w-full lg:w-[55%] flex flex-col bg-white dark:bg-dark-900 flex-1 min-h-0">
            <div className="p-5 lg:p-10 border-b border-gray-100 dark:border-dark-800 shrink-0">
                <div className="flex items-center gap-2 text-brand-600 dark:text-brand-400 font-medium text-sm mb-2">
                    <Sparkles size={16} />
                    <span>Submit to Library</span>
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white leading-tight">Share your masterpiece</h2>
                <p className="hidden lg:block text-gray-500 dark:text-gray-400 mt-2">Add details to help others find and remix your prompt.</p>
            </div>

            <div className="flex-1 overflow-y-auto p-5 lg:p-10 space-y-5 lg:space-y-6 custom-scrollbar">
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-900 dark:text-gray-200">Title</label>
                    <input 
                        type="text" 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-gray-50 dark:bg-dark-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all placeholder:text-gray-400"
                        placeholder="e.g. Neon Cyberpunk City"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-900 dark:text-gray-200">Model Used</label>
                    <div className="relative group">
                        <select
                            value={selectedModel}
                            onChange={(e) => {
                                setSelectedModel(e.target.value);
                                if (e.target.value !== 'Other') {
                                    setCustomModel('');
                                }
                            }}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-gray-50 dark:bg-dark-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:outline-none appearance-none cursor-pointer hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors"
                        >
                            <option value="" disabled>Select AI Model</option>
                            {POPULAR_MODELS.map(m => (
                                <option key={m} value={m}>{m}</option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 pointer-events-none group-hover:text-brand-500 transition-colors" size={18} />
                    </div>
                    
                    {selectedModel === 'Other' && (
                        <div className="mt-3 animate-slide-down">
                            <input 
                                type="text" 
                                value={customModel}
                                onChange={(e) => setCustomModel(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:outline-none placeholder:text-gray-400 shadow-sm"
                                placeholder="Enter custom model name"
                                autoFocus
                            />
                        </div>
                    )}
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                         <label className="text-sm font-semibold text-gray-900 dark:text-gray-200">Prompt</label>
                         <button 
                            onClick={handleEnhancePrompt}
                            disabled={isEnhancing || !promptText.trim()}
                            className="text-xs text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed group"
                         >
                            {isEnhancing ? (
                                <Loader2 size={12} className="animate-spin" />
                            ) : (
                                <Wand2 size={12} className="group-hover:rotate-12 transition-transform" />
                            )}
                            {isEnhancing ? 'Enhancing...' : 'Improve with AI'}
                         </button>
                    </div>
                    <textarea 
                        value={promptText}
                        onChange={(e) => setPromptText(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-gray-50 dark:bg-dark-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:outline-none min-h-[100px] lg:min-h-[120px] resize-none placeholder:text-gray-400 leading-relaxed"
                        placeholder="Describe the image in detail..."
                    />
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <label className="text-sm font-semibold text-gray-900 dark:text-gray-200">Tags</label>
                        <button 
                            onClick={() => handleAutoTag(promptText)}
                            disabled={isTagging || !promptText.trim()}
                            className="text-xs text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isTagging ? <Loader2 size={10} className="animate-spin" /> : <Sparkles size={10} />}
                            Auto-tag
                        </button>
                    </div>
                    <input 
                        type="text" 
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-gray-50 dark:bg-dark-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:outline-none placeholder:text-gray-400"
                        placeholder="cyberpunk, sci-fi (comma separated)"
                    />
                </div>

                {error && (
                    <div className="flex items-center space-x-2 text-red-500 text-sm bg-red-50 dark:bg-red-900/20 p-4 rounded-xl border border-red-100 dark:border-red-900/30 animate-slide-down">
                        <AlertCircle size={18} className="shrink-0" />
                        <span>{error}</span>
                    </div>
                )}
            </div>

            <div className="p-4 lg:p-10 border-t border-gray-100 dark:border-dark-800 shrink-0 bg-white dark:bg-dark-900 z-10">
                 <Button 
                    onClick={handleSubmit} 
                    className="w-full justify-center py-3.5 lg:py-4 text-base shadow-xl shadow-brand-500/20"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="animate-spin mr-2" size={20} />
                            Publishing...
                        </>
                    ) : 'Publish to Library'}
                </Button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SubmitModal;