/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ChevronLeft, ChevronRight, Star, MapPin, Calendar, Users, Heart, Bed, ShieldCheck, HelpCircle, ShieldAlert, Sparkles } from 'lucide-react';
import { Room, Booking, User, AppView } from '../types';
import { getAssetUrl, formatCurrency, calculateNights } from '../utils';

interface ChamberDetailsViewProps {
  room: Room;
  user: User | null;
  onGoBack: () => void;
  onBookRoom: (roomId: string, checkIn: string, checkOut: string, guests: number, totalCost: number, guestName?: string) => void;
  onToggleFavorite: (roomId: string) => void;
}

export default function ChamberDetailsView({
  room,
  user,
  onGoBack,
  onBookRoom,
  onToggleFavorite
}: ChamberDetailsViewProps) {
  // Image Slideshow logic
  const [activeImageIdx, setActiveImageIdx] = React.useState(0);
  
  // Carousel images mapping relative to assets
  const slideImages = [
    getAssetUrl(room.id === 'golden-griffin' ? 'golden-griffin-main' : (room.id === 'silver-hunter' ? 'silver-hunter-main' : 'moonlight-haven-main')),
    getAssetUrl('tavern_parlor_room'),
    getAssetUrl('tavern_washrooms_amenities'),
    getAssetUrl('tavern_fireside_chamber'),
    getAssetUrl('tavern_overlook_balcony')
  ];

  // Reservation Form State variables
  const [checkIn, setCheckIn] = React.useState('2026-06-20');
  const [checkOut, setCheckOut] = React.useState('2026-06-23');
  const [guests, setGuests] = React.useState(2);
  const [isFavorite, setIsFavorite] = React.useState(user ? user.favoriteRooms.includes(room.id) : false);
  const [bookingError, setBookingError] = React.useState('');
  const [guestName, setGuestName] = React.useState('');

  // Sync isFavorite state with updated properties
  React.useEffect(() => {
    setIsFavorite(user ? user.favoriteRooms.includes(room.id) : false);
    if (user && (user.role === 'Administrator' || user.email === 'admin') && !guestName) {
      setGuestName('Noble Traveler');
    }
  }, [user, room.id]);

  const nightsCount = calculateNights(checkIn, checkOut);
  const totalCost = room.price * nightsCount;

  const handleNextSlide = () => {
    setActiveImageIdx((prev) => (prev + 1) % slideImages.length);
  };

  const handlePrevSlide = () => {
    setActiveImageIdx((prev) => (prev - 1 + slideImages.length) % slideImages.length);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError('');

    // Field audits
    if (!checkIn || !checkOut) {
      setBookingError('Input date triggers for check-in & check-out');
      return;
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    if (checkOutDate <= checkInDate) {
      setBookingError('Leaving timeline must terminate after commencement night!');
      return;
    }

    if (guests > room.maxGuests) {
      setBookingError(`This chamber supports at most ${room.maxGuests} guests`);
      return;
    }

    // Book it trigger!
    onBookRoom(room.id, checkIn, checkOut, guests, totalCost, guestName.trim() || undefined);
  };

  return (
    <div className="flex-1 py-8 px-4 sm:px-6 md:px-8 bg-[#030304] text-zinc-100 overflow-y-auto h-full text-left font-sans">
      
      {/* Back button and breadcrumb path */}
      <nav className="flex items-center gap-2 mb-6">
        <button
          onClick={onGoBack}
          className="p-1 px-2.5 rounded-lg border border-zinc-900 bg-zinc-950/60 text-xs text-zinc-400 hover:text-amber-100 flex items-center gap-1.5 transition-colors cursor-pointer select-none"
        >
          <ChevronLeft className="w-3.5 h-3.5 text-amber-500" />
          <span>Back to Browse</span>
        </button>

        <span className="text-zinc-600 text-xs font-mono">/</span>
        <button onClick={onGoBack} className="text-zinc-500 hover:text-zinc-300 text-xs font-mono cursor-pointer">
          Browse Chambers
        </button>
        <span className="text-zinc-600 text-xs font-mono">/</span>
        <span className="text-amber-400 font-serif text-xs font-medium tracking-wide">Chamber Details</span>
      </nav>

      {/* Main Split Layout: Slide Gallery on Left, Details/Booking panel on Right */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        
        {/* Left Aspect: Carousel Slide Selection matching Image 6 exactly */}
        <div className="xl:col-span-7 flex flex-col gap-4">
          
          {/* Large Image Frame with swipe controllers */}
          <div className="relative aspect-[16:10] rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-900 shadow-2xl group">
            <img
              src={slideImages[activeImageIdx]}
              alt={room.title}
              className="w-full h-full object-cover transition-all"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/30 to-transparent"></div>

            {/* Bookmark button nested in image */}
            <button
              onClick={() => {
                onToggleFavorite(room.id);
                setIsFavorite(!isFavorite);
              }}
              className="absolute top-4 right-4 p-2.5 bg-zinc-950/80 border border-zinc-850 rounded-xl hover:border-amber-500/40 text-zinc-400 hover:text-amber-400 transition-colors cursor-pointer shadow-md"
            >
              <Heart className={`w-4 h-4 transition-all ${
                isFavorite ? 'text-amber-500 fill-amber-500' : 'text-zinc-500'
              }`} />
            </button>

            {/* Left Controller */}
            <button
              onClick={handlePrevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 bg-zinc-950/85 backdrop-blur border border-zinc-850 hover:border-amber-500/30 rounded-xl text-zinc-400 hover:text-amber-100 transition-all cursor-pointer opacity-0 group-hover:opacity-100 shadow-md"
            >
              <ChevronLeft className="w-4 h-4 text-amber-500" />
            </button>

            {/* Right Controller */}
            <button
              onClick={handleNextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 bg-zinc-950/85 backdrop-blur border border-zinc-850 hover:border-amber-500/30 rounded-xl text-zinc-400 hover:text-amber-100 transition-all cursor-pointer opacity-0 group-hover:opacity-100 shadow-md"
            >
              <ChevronRight className="w-4 h-4 text-amber-500" />
            </button>

            {/* Photo Index Tracker */}
            <span className="absolute bottom-4 right-4 px-3 py-1 bg-zinc-950/80 border border-zinc-850 text-[0.62rem] tracking-wider text-zinc-400 font-mono rounded-lg">
              {activeImageIdx + 1} / {slideImages.length}
            </span>
          </div>

          {/* Row of small thumbnails */}
          <div className="grid grid-cols-5 gap-3">
            {slideImages.map((thumbSrc, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIdx(idx)}
                className={`aspect-[4/3] rounded-lg overflow-hidden bg-zinc-950 border cursor-pointer transition-all ${
                  activeImageIdx === idx
                    ? 'border-amber-500 scale-[1.02] shadow-[0_0_12px_rgba(245,158,11,0.2)]'
                    : 'border-zinc-900 opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={thumbSrc}
                  alt={`Thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>

        </div>

        {/* Right Aspect: Core Details and metadata matching layout of Image 6 */}
        <div className="xl:col-span-5 bg-[#0c0c0e]/80 border border-zinc-900 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative">
          
          {/* Gold Banner Label */}
          <div className="flex items-center gap-2">
            <span className="text-amber-500 font-serif text-[0.55rem] tracking-[0.25em] font-bold uppercase animate-pulse">
              ✦ {room.category}
            </span>
            <span className="h-[1px] flex-1 bg-gradient-to-r from-amber-500/20 via-transparent to-transparent"></span>
          </div>

          {/* Room Title */}
          <div>
            <h1 className="font-serif text-2.5xl sm:text-3xl text-amber-100 font-bold tracking-wide">
              {room.title}
            </h1>
            <p className="text-xs sm:text-sm text-amber-500/90 font-light mt-1.5 italic">
              "{room.description}"
            </p>
          </div>

          {/* Rating, Reviews, Floor Row */}
          <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400 font-mono py-2.5 border-y border-zinc-900/60">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span className="text-amber-200 font-semibold">{room.rating}</span>
              <span className="text-zinc-500">({room.reviewsCount} reviews)</span>
            </div>
            
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-700"></span>

            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-amber-500" />
              <span className="text-zinc-300 font-medium">{room.floor}</span>
            </div>

            <span className="w-1.5 h-1.5 rounded-full bg-zinc-700"></span>

            <span className="inline-flex px-2 py-0.5 bg-emerald-950/20 text-emerald-400 border border-emerald-500/10 text-[0.6rem] font-bold tracking-wider uppercase rounded">
              Available
            </span>
          </div>

          {/* Rate per night */}
          <div>
            <span className="text-[0.62rem] text-zinc-500 uppercase tracking-widest block font-mono">
              Nightly Rate
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="font-serif text-3xl text-amber-300 font-bold">
                {formatCurrency(room.price)}
              </span>
              <span className="text-xs text-zinc-500 font-mono">/ night</span>
            </div>
          </div>

          {/* Long Description Text Block */}
          <div className="space-y-2 text-zinc-400 leading-relaxed font-light text-xs sm:text-sm">
            <p>{room.longDescription}</p>
          </div>

        </div>

      </div>

      {/* Grid of details: Amenities Grid & Reservation Inputs matching Image 6 bottom */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start mt-8 pb-12">
        
        {/* Left Side: Amenities List Column */}
        <div className="xl:col-span-7 bg-[#0a0a0c]/50 border border-zinc-900/80 rounded-2xl p-6 shadow-xl">
          <h3 className="font-serif text-xs tracking-[0.2em] text-zinc-400 uppercase font-semibold mb-6 flex items-center gap-2">
            <span>🛡️</span>
            <span>Chamber Amenities</span>
          </h3>

          {/* 3 Columns block */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6">
            {room.amenities.map((amenity, idx) => (
              <div key={idx} className="flex items-center gap-3 text-xs text-zinc-400 font-light hover:text-amber-100 transition-colors">
                <div className="w-4.5 h-4.5 border border-amber-500/10 rounded-md bg-zinc-950 flex items-center justify-center text-amber-500 flex-shrink-0 text-[0.6rem]">
                  ✦
                </div>
                <span>{amenity}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Integrated date and cost widget + "Why Book Direct?" */}
        <div className="xl:col-span-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-6">
          
          {/* Reservation Widget form block */}
          <div className="bg-[#0b0b0d] border border-zinc-900 rounded-2xl p-6 space-y-6 shadow-xl">
            <h3 className="font-serif text-xs tracking-[0.2em] text-zinc-400 uppercase font-semibold flex items-center gap-2">
              <span>📅</span>
              <span>Reserve Chamber</span>
            </h3>

            {bookingError && (
              <div className="p-3 bg-red-950/20 border border-red-900/20 text-[0.68rem] text-red-450 rounded-lg text-center flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-red-400 flex-shrink-0" />
                <span>{bookingError}</span>
              </div>
            )}

            <form onSubmit={handleBookingSubmit} className="space-y-4.5">
              
              {/* Checkin / Checkout row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1 text-left">
                  <label className="text-[0.6rem] font-semibold tracking-wider text-zinc-500 uppercase font-mono">
                    Check-In
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    required
                    className="w-full bg-zinc-950 border border-zinc-800 text-xs text-amber-100 rounded-lg p-2.5 focus:outline-none focus:border-amber-500/40"
                  />
                </div>

                <div className="space-y-1 text-left">
                  <label className="text-[0.6rem] font-semibold tracking-wider text-zinc-500 uppercase font-mono">
                    Check-Out
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    required
                    className="w-full bg-zinc-950 border border-zinc-800 text-xs text-amber-100 rounded-lg p-2.5 focus:outline-none focus:border-amber-500/40"
                  />
                </div>
              </div>

              {/* Guests Selection */}
              <div className="space-y-1 text-left">
                <label className="text-[0.6rem] font-semibold tracking-wider text-zinc-500 uppercase font-mono">
                  Registered Guests
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full bg-zinc-950 border border-zinc-800 text-xs text-amber-200 rounded-lg p-2.5 focus:outline-none focus:border-amber-500/45 cursor-pointer"
                >
                  {[1, 2, 3, 4].map(num => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>

              {/* Admin Special Option: Specify Guest Name */}
              {user && (user.role === 'Administrator' || user.email === 'admin') && (
                <div className="space-y-1.5 text-left bg-gradient-to-r from-amber-500/[0.03] to-amber-500/[0.01] border border-amber-500/20 p-3.5 rounded-xl shadow-inner">
                  <label className="text-[0.6rem] font-bold tracking-wider text-amber-400 uppercase font-mono flex items-center gap-1.5">
                    <span>👑</span>
                    <span>Admin Option: Specify Guest Name</span>
                  </label>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Enter traveler's or guest's name"
                    required
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500/40 text-xs text-amber-100 rounded-lg p-2.5 focus:outline-none"
                  />
                  <p className="text-[0.62rem] text-zinc-500 leading-tight">
                    Specify the traveler's name so this booking registers accurately in the ledger.
                  </p>
                </div>
              )}

              {/* Separator line */}
              <div className="h-[1px] bg-zinc-900"></div>

              {/* Dynamic cost calculations */}
              <div className="flex items-center justify-between text-left">
                <div>
                  <span className="text-zinc-500 text-xs font-light block">
                    Total stay rate (for {nightsCount} {nightsCount === 1 ? 'night' : 'nights'})
                  </span>
                  <span className="text-[0.65rem] text-zinc-500 uppercase tracking-widest font-mono">
                    ₱{room.price} × {nightsCount} nights
                  </span>
                </div>
                <span className="font-serif text-2xl text-amber-300 font-bold">
                  {formatCurrency(totalCost)}
                </span>
              </div>

              {/* Book Now Button Trigger */}
              <button
                type="submit"
                className="w-full group relative flex items-center justify-center gap-2.5 py-3.5 bg-[#1e1333] border border-amber-500/35 hover:border-amber-500/65 text-amber-100 font-serif text-xs font-semibold uppercase tracking-[0.2em] rounded-lg shadow-lg cursor-pointer overflow-hidden transition-all duration-300"
              >
                <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <Calendar className="w-4 h-4 text-amber-400 group-hover:translate-x-0.5 transition-all" />
                <span>Book Chamber Now</span>
              </button>

            </form>

            {/* Trust Badges matching image 6 bottom */}
            <div className="pt-3 border-t border-zinc-900/60 flex items-center justify-around text-[0.62rem] text-zinc-500 font-mono">
              <span className="flex items-center gap-1">🛡️ Secure booking</span>
              <span className="w-1 h-1 rounded-full bg-zinc-700"></span>
              <span className="flex items-center gap-1">✦ No hidden fees</span>
              <span className="w-1 h-1 rounded-full bg-zinc-700"></span>
              <span className="flex items-center gap-1">⚡ Instant hold</span>
            </div>

          </div>

          {/* "Why Book Direct?" informational card matching Image 6 */}
          <div className="bg-[#0b0b0d] border border-zinc-900 rounded-2xl p-6 text-left space-y-4.5 shadow-xl">
            <h3 className="font-serif text-xs tracking-[0.2em] text-amber-500 uppercase font-semibold">
              Why Book Direct?
            </h3>
            
            <div className="space-y-4">
              {/* Item 1 */}
              <div className="flex items-start gap-3">
                <span className="p-1.5 bg-blue-950/10 border border-blue-500/10 text-blue-400 text-xs rounded-md">🛡️</span>
                <div>
                  <h4 className="text-xs text-amber-100/90 font-semibold font-serif uppercase tracking-wider">
                    Best Price Guarantee
                  </h4>
                  <p className="text-[0.68rem] text-zinc-500 mt-1 leading-relaxed font-light">
                    Get the absolute best rates when you book directly with our barkeeper.
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-start gap-3">
                <span className="p-1.5 bg-purple-950/10 border border-purple-500/10 text-purple-400 text-xs rounded-md">✦</span>
                <div>
                  <h4 className="text-xs text-amber-100/90 font-semibold font-serif uppercase tracking-wider">
                    No Hidden Fees
                  </h4>
                  <p className="text-[0.68rem] text-zinc-500 mt-1 leading-relaxed font-light">
                    Clear transparent rates. What you see is exactly what your pouch spends.
                  </p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="flex items-start gap-3">
                <span className="p-1.5 bg-amber-500/[0.03] border border-amber-500/20 text-amber-400 text-xs rounded-md">⚡</span>
                <div>
                  <h4 className="text-xs text-amber-100/90 font-semibold font-serif uppercase tracking-wider">
                    Guild Exclusive Perks
                  </h4>
                  <p className="text-[0.68rem] text-zinc-500 mt-1 leading-relaxed font-light">
                    Enjoy complimentary warm baths and draft elderberry cider upon arrival.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
