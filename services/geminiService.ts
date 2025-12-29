import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

export const enhancePrompt = async (originalPrompt: string): Promise<string> => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const prompt = `You are an expert prompt engineer for AI image generators like Midjourney and DALL-E. 
    Take the following simple prompt and expand it into a detailed, high-quality descriptive prompt for an image generator. 
    Add details about lighting, composition, style, and camera settings if appropriate.
    Keep the core idea of the original prompt but make it more vivid.
    
    Original Prompt: "${originalPrompt}"
    
    Enhanced Prompt:`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    return text.trim();
  } catch (error) {
    console.error("Error enhancing prompt:", error);
    return originalPrompt;
  }
};

export const getSuggestedTags = async (promptText: string): Promise<string[]> => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const prompt = `Based on the following image generation prompt, suggest 4-6 short, relevant tags or categories (one word each).
    Return ONLY a comma-separated list of tags.
    
    Prompt: "${promptText}"
    
    Tags:`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    return text.split(',').map(tag => tag.trim().toLowerCase()).filter(tag => tag.length > 0);
  } catch (error) {
    console.error("Error getting suggested tags:", error);
    return [];
  }
};

export const generateImageFromPrompt = async (prompt: string): Promise<string> => {
  // This is a placeholder as the current SDK and public Gemini models 
  // generally don't return images via generateContent in this way for standard flash models.
  // Using a placeholder image for demo purposes if it fails.
  try {
     // If the user has a specific multimodal model that supports image generation output:
     const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
     await model.generateContent(prompt);
     // Note: Standard Gemini doesn't return base64 images directly in generateContent text responses.
     // For now, return a random beautiful image as a fallback.
     return `https://picsum.photos/800/600?random=${Math.floor(Math.random() * 1000)}`;
  } catch (error) {
    console.error("Error generating image:", error);
    return `https://picsum.photos/800/600?random=${Date.now()}`;
  }
};
