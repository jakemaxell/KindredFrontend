import type { CardData } from '@/components/swipe-card';

// Sample data for BookTok and motorcycle enthusiasts
export const MOCK_CARDS: CardData[] = [
  {
    id: '1',
    type: 'book',
    title: 'Project Hail Mary',
    subtitle: 'Andy Weir',
    genre: 'Sci-Fi',
    imageUri: 'https://covers.openlibrary.org/b/id/12883430-L.jpg',
  },
  {
    id: '2',
    type: 'motorcycle',
    title: 'Ducati Panigale V4',
    subtitle: 'Sport bike • 1103cc',
    year: 2024,
    imageUri: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600',
  },
  {
    id: '3',
    type: 'book',
    title: 'Fourth Wing',
    subtitle: 'Rebecca Yarros',
    genre: 'Fantasy Romance',
    imageUri: 'https://covers.openlibrary.org/b/id/13146206-L.jpg',
  },
  {
    id: '4',
    type: 'motorcycle',
    title: 'Triumph Bonneville',
    subtitle: 'Classic • 900cc',
    year: 2023,
    imageUri: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600',
  },
  {
    id: '5',
    type: 'book',
    title: 'ACOTAR',
    subtitle: 'Sarah J. Maas',
    genre: 'Romantasy',
  },
  {
    id: '6',
    type: 'motorcycle',
    title: 'Harley-Davidson Softail',
    subtitle: 'Cruiser • Milwaukee-Eight',
    year: 2024,
  },
];
