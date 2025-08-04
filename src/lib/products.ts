import type { Product } from './types';

export const products: Product[] = [
  // Cookies
  {
    id: 'cookie-1',
    name: 'Classic Chocolate Chip',
    description: 'Crispy edges, soft center, loaded with chocolate chips.',
    price: 1.50,
    image: 'https://placehold.co/400x400.png',
    category: 'Cookies',
    aiHint: 'chocolate chip cookie'
  },
  {
    id: 'cookie-2',
    name: 'Oatmeal Raisin Delight',
    description: 'A chewy classic with sweet raisins and a hint of cinnamon.',
    price: 1.75,
    image: 'https://placehold.co/400x400.png',
    category: 'Cookies',
    aiHint: 'oatmeal raisin cookie'
  },
  {
    id: 'cookie-3',
    name: 'Peanut Butter Heaven',
    description: 'Rich and nutty, a perfect treat for peanut butter lovers.',
    price: 1.60,
    image: 'https://placehold.co/400x400.png',
    category: 'Cookies',
    aiHint: 'peanut butter cookie'
  },
  {
    id: 'cookie-4',
    name: 'Sugar Cookie Sparkle',
    description: 'A buttery sweet cookie with a sprinkle of sparkling sugar.',
    price: 1.40,
    image: 'https://placehold.co/400x400.png',
    category: 'Cookies',
    aiHint: 'sugar cookie'
  },
  {
    id: 'cookie-5',
    name: 'Double Chocolate Fudge',
    description: 'For the ultimate chocolate fan, a rich and fudgy delight.',
    price: 2.00,
    image: 'https://placehold.co/400x400.png',
    category: 'Cookies',
    aiHint: 'chocolate fudge cookie'
  },
  {
    id: 'cookie-6',
    name: 'Macadamia Nut Dream',
    description: 'Buttery cookies filled with white chocolate and macadamia nuts.',
    price: 2.25,
    image: 'https://placehold.co/400x400.png',
    category: 'Cookies',
    aiHint: 'macadamia nut cookie'
  },
  // Cakes
  {
    id: 'cake-1',
    name: 'Red Velvet Slice',
    description: 'Classic red velvet cake with a rich cream cheese frosting.',
    price: 5.50,
    image: 'https://placehold.co/400x400.png',
    category: 'Cakes',
    aiHint: 'red velvet cake'
  },
  {
    id: 'cake-2',
    name: 'Carrot Cake Slice',
    description: 'Moist and flavorful, topped with a delicious cream cheese icing.',
    price: 5.75,
    image: 'https://placehold.co/400x400.png',
    category: 'Cakes',
    aiHint: 'carrot cake slice'
  },
  {
    id: 'cake-3',
    name: 'New York Cheesecake',
    description: 'A rich, dense, and creamy cheesecake with a graham cracker crust.',
    price: 6.00,
    image: 'https://placehold.co/400x400.png',
    category: 'Cakes',
    aiHint: 'new york cheesecake'
  },
  {
    id: 'cake-4',
    name: 'Black Forest Cake',
    description: 'Layers of chocolate cake, whipped cream, and cherries.',
    price: 6.25,
    image: 'https://placehold.co/400x400.png',
    category: 'Cakes',
    aiHint: 'black forest cake'
  },
  {
    id: 'cake-5',
    name: 'Lemon Drizzle Loaf',
    description: 'A zesty and moist lemon loaf cake with a sweet drizzle.',
    price: 4.50,
    image: 'https://placehold.co/400x400.png',
    category: 'Cakes',
    aiHint: 'lemon loaf cake'
  },
    {
    id: 'cake-6',
    name: 'Coffee Walnut Cake',
    description: 'A delightful coffee-flavored sponge with crunchy walnuts.',
    price: 5.80,
    image: 'https://placehold.co/400x400.png',
    category: 'Cakes',
    aiHint: 'coffee walnut cake'
  },
  {
    id: 'cake-7',
    name: 'Victoria Sponge Slice',
    description: 'A classic British cake with jam and cream filling.',
    price: 5.25,
    image: 'https://placehold.co/400x400.png',
    category: 'Cakes',
    aiHint: 'victoria sponge cake'
  },
  // Puff Pastries
  {
    id: 'puff-1',
    name: 'Classic Butter Croissant',
    description: 'Flaky, buttery, and light. A perfect start to any day.',
    price: 2.50,
    image: 'https://placehold.co/400x400.png',
    category: 'Puff Pastries',
    aiHint: 'butter croissant'
  },
  {
    id: 'puff-2',
    name: 'Almond Croissant',
    description: 'Filled and topped with a sweet almond frangipane.',
    price: 3.25,
    image: 'https://placehold.co/400x400.png',
    category: 'Puff Pastries',
    aiHint: 'almond croissant'
  },
  {
    id: 'puff-3',
    name: 'Cheese Danish',
    description: 'A flaky pastry with a sweet cream cheese filling.',
    price: 3.00,
    image: 'https://placehold.co/400x400.png',
    category: 'Puff Pastries',
    aiHint: 'cheese danish'
  },
  {
    id: 'puff-4',
    name: 'Apple Turnover',
    description: 'Flaky pastry filled with a spiced apple compote.',
    price: 2.75,
    image: 'https://placehold.co/400x400.png',
    category: 'Puff Pastries',
    aiHint: 'apple turnover'
  },
  {
    id: 'puff-5',
    name: 'Sausage Roll',
    description: 'Savory sausage meat wrapped in a flaky puff pastry.',
    price: 3.50,
    image: 'https://placehold.co/400x400.png',
    category: 'Puff Pastries',
    aiHint: 'sausage roll'
  },
  {
    id: 'puff-6',
    name: 'Spinach & Feta Puff',
    description: 'A savory pastry filled with spinach and creamy feta cheese.',
    price: 3.20,
    image: 'https://placehold.co/400x400.png',
    category: 'Puff Pastries',
    aiHint: 'savory pastry'
  },
  {
    id: 'puff-7',
    name: 'Pain au Chocolat',
    description: 'A buttery croissant with two sticks of dark chocolate inside.',
    price: 2.80,
    image: 'https://placehold.co/400x400.png',
    category: 'Puff Pastries',
    aiHint: 'chocolate croissant'
  }
];
