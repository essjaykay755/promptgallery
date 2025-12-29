export interface Prompt {
  id: string;
  title: string;
  promptText: string;
  imageUrl: string;
  author: {
    name: string;
    avatar: string;
  };
  tags: string[];
  likes: number;
  model: string;
  aspectRatio: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
}

export type SortOption = 'newest' | 'popular' | 'trending';