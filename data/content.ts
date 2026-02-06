import { Language } from '../types';

export const mockData: Language[] = [
  {
    id: 'triqui-bajo',
    name: 'Triqui Bajo',
    categories: [
      {
        id: 'numbers',
        name: 'Numbers',
        items: [
          { id: '1', english: 'One', spanish: 'Uno', native: "'o" },
          { id: '2', english: 'Two', spanish: 'Dos', native: 'wii' },
          { id: '3', english: 'Three', spanish: 'Tres', native: 'wa\'n' },
        ]
      },
      {
        id: 'animals',
        name: 'Animals',
        items: [
          { 
            id: 'dog', 
            english: 'Dog', 
            spanish: 'Perro', 
            native: 'chuvee', 
            image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' 
          },
          { 
            id: 'cat', 
            english: 'Cat', 
            spanish: 'Gato', 
            native: 'kuno', 
            image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' 
          },
        ]
      },
      { id: 'anatomy', name: 'Human Anatomy', items: [] },
      { id: 'days', name: 'Days', items: [] },
      { id: 'months', name: 'Months', items: [] },
      { id: 'pronounce', name: 'Pronounce', items: [] },
    ]
  },
  { id: 'zapoteco', name: 'Zapoteco', categories: [] },
  { id: 'mixe', name: 'Mixe', categories: [] },
  { id: 'mixteco', name: 'Mixteco', categories: [] },
  { id: 'nahuatl', name: 'Nahuatl', categories: [] },
  { id: 'mazateco', name: 'Mazateco', categories: [] },
  { id: 'maya', name: 'Maya', categories: [] },
];