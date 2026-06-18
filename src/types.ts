/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Room {
  id: string;
  title: string;
  category: 'Premium Suite' | 'Hunter Chamber' | 'Mystical Lodge' | 'Standard Room';
  description: string;
  longDescription: string;
  price: number; // in PHP (₱) or as a number
  rating: number;
  reviewsCount: number;
  floor: string;
  amenities: string[];
  images: string[];
  maxGuests: number;
  available: boolean;
}

export type BookingStatus = 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled' | 'Rejected';

export interface Booking {
  id: string;
  bookingId: string; // e.g. GH-2026-0008
  roomId: string;
  roomTitle: string;
  roomImage: string;
  checkIn: string; // "YYYY-MM-DD"
  checkOut: string; // "YYYY-MM-DD"
  guests: number;
  totalCost: number;
  status: BookingStatus;
  bookedOn: string; // "YYYY-MM-DD"
  userEmail?: string; // Links booking to a specific user
  guestName?: string; // Name of person who is going to book
}

export interface User {
  name: string;
  email: string;
  avatar: string;
  role: string; // e.g. "Elite Adventurer", "Novice Explorer"
  favoriteRooms: string[]; // room.id list
  password?: string;
}

export type AppView = 'landing' | 'login' | 'register' | 'dashboard' | 'chamber-details' | 'my-bookings' | 'profile' | 'admin-dashboard' | 'admin-chambers' | 'admin-reservations';
