
  export type Product = {
    id: string;
    name: string;
    description: string;
    calories: number;
    price: number;
    rating: number;
    reviews: number;
    category: string;
    image: string;
  };
  
  export const categories = [
    { id: 'all', name: 'All Starbucks' },
    { id: 'drinks', name: 'Drinks' },
    { id: 'food', name: 'Food' },
    { id: 'cold', name: 'Cold Coffees' },
    { id: 'iced', name: 'Iced Tea' },
    { id: 'hot', name: 'Hot Chocolate' },
    { id: 'desserts', name: 'Desserts' },
  ];

  export const products: Product[] = [                                                                                                                              
    {
      id: '1',
      name: 'Mix Ice Cream',
      description: 'Mix Ice Creame with Chocolate.',
      calories: 760,
      price: 8.99,
      rating: 4.4,
      reviews: 3100,
      category: 'cold',
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400',
    },
    {
      id: '2',
      name: 'Peanut Cookie',
      description: 'Peanut Creame Frappuccino.',
      calories: 460,
      price: 4.99,
      rating: 4.2,
      reviews: 1300,
      category: 'cold',
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400',
    },
    {
      id: '3',
      name: 'Iced Pumpkin Latte',
      description: 'Mix espresso with pumpkin milk.',
      calories: 587,
      price: 4.99,
      rating: 4.4,
      reviews: 980,
      category: 'iced',
      image: 'https://images.unsplash.com/photo-1568649929103-28ffbefaca1e?w=400',
    },
    {
      id: '4',
      name: 'Iced Matcha Tea Latte',
      description: 'Mix espresso with matcha tea.',
      calories: 278,
      price: 4.99,
      rating: 4.4,
      reviews: 1300,
      category: 'iced',
      image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400',
    },
    {
      id: '5',
      name: 'Ice Tea',
      description: 'Green Ice Tea with lemons.',
      calories: 420,
      price: 3.99,
      rating: 3.8,
      reviews: 750,
      category: 'iced',
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400',
    },
    {
      id: '6',
      name: 'Chocolate Coffee',                                                                                                                                     
      description: 'Peanut Creame Coffee.',
      calories: 530,
      price: 5.99,
      rating: 3.7,
      reviews: 1300,
      category: 'drinks',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400',
    },
  ];
