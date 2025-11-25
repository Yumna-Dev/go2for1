import { UtensilsCrossed, Coffee, Wine, IceCream, Dumbbell, Sparkles, Building2, Bike } from 'lucide-react';

export const CATEGORIES = [
  { id: 1, name: 'Fine Dining', icon: UtensilsCrossed, color: 'text-amber-600' },
  { id: 2, name: 'Cafes & Coffee', icon: Coffee, color: 'text-cyan-600' },
  { id: 3, name: 'Bars & Pubs', icon: Wine, color: 'text-red-600' },
  { id: 4, name: 'Fast Food', icon: IceCream, color: 'text-pink-600' },
  { id: 5, name: 'Asian', icon: Dumbbell, color: 'text-teal-600' },
  { id: 6, name: 'Italian', icon: Sparkles, color: 'text-purple-600' },
  { id: 7, name: 'Seafood', icon: Building2, color: 'text-blue-600' },
  { id: 8, name: 'Delivery', icon: Bike, color: 'text-green-600', highlighted: true }
];

export const RESTAURANTS = [
  {
    id: 1,
    name: 'Papa Johns Pizza',
    cuisine: 'Pizza • Italian • American',
    rating: 4.5,
    distance: '1.2 km',
    deliveryTime: '25-35 min',
    discount: '50% OFF',
    deal: '2 FOR 1 Pizzas',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop',
    isPopular: true
  },
  {
    id: 2,
    name: 'Burger King',
    cuisine: 'Burgers • Fast Food • American',
    rating: 4.2,
    distance: '0.8 km',
    deliveryTime: '20-30 min',
    discount: '40% OFF',
    deal: 'Buy 1 Get 1 Free',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop',
    isPopular: true
  },
  {
    id: 3,
    name: 'Sushi Palace',
    cuisine: 'Japanese • Sushi • Asian',
    rating: 4.7,
    distance: '2.1 km',
    deliveryTime: '35-45 min',
    discount: '30% OFF',
    deal: 'All You Can Eat',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
    isPopular: false
  },
  {
    id: 4,
    name: 'Italian Bistro',
    cuisine: 'Italian • Pasta • Fine Dining',
    rating: 4.6,
    distance: '1.5 km',
    deliveryTime: '30-40 min',
    discount: '25% OFF',
    deal: 'Free Dessert',
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=400&h=300&fit=crop',
    isPopular: true
  },
  {
    id: 5,
    name: 'Thai Orchid',
    cuisine: 'Thai • Asian • Spicy',
    rating: 4.4,
    distance: '1.8 km',
    deliveryTime: '25-35 min',
    discount: '35% OFF',
    deal: 'Lunch Special',
    image: 'https://images.unsplash.com/photo-1559314809-0f155d88cb60?w=400&h=300&fit=crop',
    isPopular: false
  },
  {
    id: 6,
    name: 'Mexican Fiesta',
    cuisine: 'Mexican • Tacos • Spicy',
    rating: 4.3,
    distance: '1.0 km',
    deliveryTime: '20-30 min',
    discount: '20% OFF',
    deal: 'Free Margarita',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',
    isPopular: true

  },
  {   id: 7,
    name: 'Steak House',
    cuisine: 'Steak • American • Grill',
    rating: 4.8,
    distance: '2.5 km',
    deliveryTime: '40-50 min',
    discount: '35% OFF',
    deal: '2 FOR 1 Steaks',
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=300&fit=crop',
    isPopular: true
  },
  {
    id: 8,
    name: 'Sushi Master',
    cuisine: 'Japanese • Sushi • Seafood',
    rating: 4.9,
    distance: '1.2 km',
    deliveryTime: '30-40 min',
    discount: '40% OFF',
    deal: 'Free Appetizer',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
    isPopular: true
  },
  {
    id: 9,
    name: 'Pizza Paradise',
    cuisine: 'Pizza • Italian • Family',
    rating: 4.6,
    distance: '0.5 km',
    deliveryTime: '20-30 min',
    discount: '50% OFF',
    deal: 'Buy 1 Get 1 Free',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop',
    isPopular: false
  },
];
export const SALONS = [
  {
    id: 1,
    name: 'Luxury Hair Salon',
    services: 'Hair • Beauty • Spa',
    rating: 4.7,
    distance: '1.5 km',
    waitTime: '15-25 min',
    discount: '40% OFF',
    deal: '2 FOR 1 Haircuts',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop',
    isPopular: true
  },
  {
    id: 2,
    name: 'Royal Beauty Spa',
    services: 'Spa • Massage • Facial',
    rating: 4.8,
    distance: '2.1 km',
    waitTime: '30-45 min',
    discount: '35% OFF',
    deal: 'Free Facial',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&h=300&fit=crop',
    isPopular: true
  },
  {
    id: 3,
    name: 'Modern Barber Shop',
    services: 'Haircut • Shave • Grooming',
    rating: 4.5,
    distance: '0.8 km',
    waitTime: '10-20 min',
    discount: '50% OFF',
    deal: 'Buy 1 Get 1',
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&h=300&fit=crop',
    isPopular: false
  },
  {
    id: 4,
    name: 'Elite Nail Studio',
    services: 'Manicure • Pedicure • Nails',
    rating: 4.6,
    distance: '1.2 km',
    waitTime: '20-30 min',
    discount: '30% OFF',
    deal: 'Free Manicure',
    image: 'https://images.unsplash.com/photo-1607778833979-4a87d896a7b9?w=400&h=300&fit=crop',
    isPopular: true
  },
  {
    id: 5,
    name: 'Urban Beauty Lounge',
    services: 'Makeup • Hair • Skincare',
    rating: 4.4,
    distance: '1.8 km',
    waitTime: '25-35 min',
    discount: '25% OFF',
    deal: 'Makeup Package',
    image: 'https://images.unsplash.com/photo-1512496015859-f55b646b5a0c?w=400&h=300&fit=crop',
    isPopular: false
  },
  {
    id: 6,
    name: 'Gentlemen\'s Grooming',
    services: 'Beard • Hair • Spa',
    rating: 4.9,
    distance: '2.5 km',
    waitTime: '15-25 min',
    discount: '45% OFF',
    deal: 'Full Grooming',
    image: 'https://images.unsplash.com/photo-1621605815958-5c5b09e4bf7e?w=400&h=300&fit=crop',
    isPopular: true
  },
  {
    id: 7,
    name: 'Bliss Beauty Center',
    services: 'Waxing • Facial • Massage',
    rating: 4.3,
    distance: '1.0 km',
    waitTime: '20-30 min',
    discount: '35% OFF',
    deal: 'Spa Package',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
    isPopular: false
  },
  {
    id: 8,
    name: 'Hair Art Studio',
    services: 'Styling • Color • Treatment',
    rating: 4.7,
    distance: '1.3 km',
    waitTime: '30-40 min',
    discount: '40% OFF',
    deal: 'Color Treatment',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&h=300&fit=crop',
    isPopular: true
  },
  {
    id: 9,
    name: 'Serenity Wellness',
    services: 'Massage • Therapy • Yoga',
    rating: 4.8,
    distance: '2.2 km',
    waitTime: '40-50 min',
    discount: '30% OFF',
    deal: 'Massage Session',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=300&fit=crop',
    isPopular: true
  },
  {
    id: 10,
    name: 'Glamour Nails & Spa',
    services: 'Nails • Waxing • Facial',
    rating: 4.5,
    distance: '0.7 km',
    waitTime: '15-25 min',
    discount: '50% OFF',
    deal: 'Nail Art Package',
    image: 'https://images.unsplash.com/photo-1519415711931-702deacf5be0?w=400&h=300&fit=crop',
    isPopular: false
  }
];