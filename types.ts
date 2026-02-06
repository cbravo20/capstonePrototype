export interface WordItem {
  id: string;
  english: string;
  spanish: string;
  native: string;
  image?: string; // URL to image
}

export interface Category {
  id: string;
  name: string;
  items: WordItem[];
}

export interface Language {
  id: string;
  name: string;
  categories: Category[];
}

export enum ViewState {
  HOME = 'HOME',
  CATEGORIES = 'CATEGORIES',
  LESSON = 'LESSON',
  BOT = 'BOT',
}
