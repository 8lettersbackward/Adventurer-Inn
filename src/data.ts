/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Room, Booking, User } from './types';

export const INITIAL_ROOMS: Room[] = [
  {
    id: 'golden-griffin',
    title: 'Golden Griffin Suite',
    category: 'Premium Suite',
    description: 'The finest suite in the inn. Luxury, comfort, and prestige.',
    longDescription: 'A spacious and elegantly designed suite for adventurers seeking the best rest. Enjoy the royal comfort and premium amenities that will make your stay unforgettable.',
    price: 5000,
    rating: 4.9,
    reviewsCount: 126,
    floor: 'Second Floor',
    amenities: [
      'King-sized Bed',
      'Free Wi-Fi',
      'Balcony',
      'Private Bathroom',
      'Mini Bar',
      'Room Service',
      'Fireplace',
      'Safe Box',
      'Premium Toiletries',
      'Air Conditioning',
      'Writing Desk',
      'Daily Housekeeping'
    ],
    images: [
      'golden-griffin-main', // Will map to generated asset
      'golden-griffin-alt1',
      'golden-griffin-alt2',
      'golden-griffin-alt3',
      'golden-griffin-alt4'
    ],
    maxGuests: 4,
    available: true
  },
  {
    id: 'silver-hunter',
    title: 'Silver Hunter Chamber',
    category: 'Hunter Chamber',
    description: 'Perfect for elite hunters.',
    longDescription: 'A rugged yet clean and comfortable chamber optimized for hunters, rangers, and tracking parties. Features sturdy timber fixtures, active weapon racks, and pristine heavy furs.',
    price: 2500,
    rating: 4.7,
    reviewsCount: 84,
    floor: 'Ground Floor',
    amenities: [
      'King-sized Bed',
      'Free Wi-Fi',
      'Private Bathroom',
      'Writing Desk',
      'Fireplace',
      'Mini Bar',
      'Room Service',
      'Safe Box',
      'Daily Housekeeping'
    ],
    images: [
      'silver-hunter-main'
    ],
    maxGuests: 2,
    available: true
  },
  {
    id: 'moonlight-haven',
    title: 'Moonlight Haven',
    category: 'Mystical Lodge',
    description: 'A quiet room for peaceful rest.',
    longDescription: 'Immersed in an aura of tranquil nature, this room brings peaceful dreams. Designed in harmony with earth and sky, featuring a massive circular window overlooking the moonlit woods.',
    price: 3500,
    rating: 4.8,
    reviewsCount: 95,
    floor: 'Ground Floor',
    amenities: [
      'King-sized Bed',
      'Free Wi-Fi',
      'Balcony',
      'Private Bathroom',
      'Mini Bar',
      'Fireplace',
      'Daily Housekeeping',
      'Air Conditioning',
      'Writing Desk'
    ],
    images: [
      'moonlight-haven-main'
    ],
    maxGuests: 3,
    available: true
  },
  {
    id: 'shadow-rogue',
    title: 'Shadow Rogue Den',
    category: 'Standard Room',
    description: 'Quiet, dark and out of sight.',
    longDescription: 'A discreet hideout designed for travelers who value complete privacy and darkness. Tucked away behind a secret corridor on the lower floor, it features rich velvet sound-dampening drapery.',
    price: 1800,
    rating: 4.6,
    reviewsCount: 62,
    floor: 'Basement Level',
    amenities: [
      'Queen-sized Bed',
      'Free Wi-Fi',
      'Private Bathroom',
      'Writing Desk',
      'Safe Box',
      'Room Service'
    ],
    images: [
      'silver-hunter-main' // fallback reuse
    ],
    maxGuests: 2,
    available: true
  },
  {
    id: 'wizard-tower-observatory',
    title: 'Wizard Tower Observatory',
    category: 'Premium Suite',
    description: 'Magical heights with a view of the cosmos.',
    longDescription: 'Perched at the highest stone turret of the inn, this sanctuary is equipped with celestial globes, self-lighting candelabras, and a skylight dome for star-gazing.',
    price: 6500,
    rating: 5.0,
    reviewsCount: 48,
    floor: 'Fourth Floor',
    amenities: [
      'King-sized Bed',
      'Free Wi-Fi',
      'Balcony',
      'Private Bathroom',
      'Mini Bar',
      'Fireplace',
      'Room Service',
      'Safe Box',
      'Premium Toiletries',
      'Writing Desk',
      'Daily Housekeeping'
    ],
    images: [
      'golden-griffin-main' // fallback reuse
    ],
    maxGuests: 2,
    available: true
  }
];

export const INITIAL_USER: User = {
  name: 'Aragorn',
  email: 'strider@rangers.org',
  avatar: 'aragorn-avatar-main', // Will map to generated asset
  role: 'Elite Adventurer',
  favoriteRooms: ['golden-griffin', 'moonlight-haven']
};

export const INITIAL_BOOKINGS: Booking[] = [];
