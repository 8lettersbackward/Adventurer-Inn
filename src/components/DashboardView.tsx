/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Calendar, Compass, Clock, Heart, ArrowRight, Star, MapPin, CheckCircle, Flame, Shield, Coins, Search, Sparkles } from 'lucide-react';
import { Room, Booking, User, AppView } from '../types';
import { getAssetUrl, formatCurrency } from '../utils';

interface DashboardViewProps {
  rooms: Room[];
  bookings: Booking[];
  user: User;
  onSelectRoom: (roomId: string) => void;
  onToggleFavorite: (roomId: string) => void;
  onSelectBooking: (bookingId: string) => void;
  setView: (view: AppView, scrollToChambers?: boolean) => void;
  scrollToChambers?: boolean;
  onScrollToChambersDone?: () => void;
}

export default function DashboardView({
  rooms,
  bookings,
  user,
  onSelectRoom,
  onToggleFavorite,
  onSelectBooking,
  setView,
  scrollToChambers,
  onScrollToChambersDone
}: DashboardViewProps) {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<string>('All');

  React.useEffect(() => {
    if (scrollToChambers) {
      const el = document.getElementById('all-chambers-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        onScrollToChambersDone?.();
      } else {
        const timer = setTimeout(() => {
          const elRetry = document.getElementById('all-chambers-section');
          if (elRetry) {
            elRetry.scrollIntoView({ behavior: 'smooth' });
            onScrollToChambersDone?.();
          }
        }, 50);
        return () => clearTimeout(timer);
      }
    }
  }, [scrollToChambers, onScrollToChambersDone]);

  // Filter rooms based on selection
  const filteredRooms = rooms.filter(room => {
    const matchesSearch = room.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          room.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || room.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Calculate dynamic stats
  const totalBookingsCount = bookings.length;
  // Confirmed bookings
  const pendingCount = bookings.filter(b => b.status === 'Pending').length;
  const currentStaysCount = bookings.filter(b => b.status === 'Confirmed').length;
  
  // Total Spent (accumulate total cost of all non-cancelled bookings)
  const totalSpentVal = bookings
    .filter(b => b.status !== 'Cancelled')
    .reduce((sum, b) => sum + b.totalCost, 0);

  // Active current/first booking to display as "Current Booking" spotlight
  const activeSpotlightBooking = bookings.find(b => b.status === 'Confirmed' || b.status === 'Pending');

  return (
    <div className="flex-1 py-8 px-4 sm:px-6 md:px-8 bg-[#030304] text-zinc-100 overflow-y-auto h-full text-left">
      
      {/* Top Welcome Title Grid Area */}
      <div className="pb-6 border-b border-zinc-900 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3.5xl text-amber-100 font-semibold tracking-wide flex items-center gap-3">
            <span>Welcome back, {user.name}!</span>
            <span className="text-amber-500 hover:scale-125 transition-transform animate-pulse-slow">🗲</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 font-light">
            Rest, plan, and prepare for your next journey.
          </p>
        </div>

        {/* Small desktop status card */}
        <div className="flex items-center gap-3 bg-[#0d0d10] border border-amber-500/10 px-4 py-2 rounded-xl">
          <Shield className="w-4 h-4 text-amber-500" />
          <div className="text-left">
            <span className="text-[0.6rem] text-zinc-500 block uppercase font-mono tracking-widest leading-none">Roster Class</span>
            <span className="text-[0.7rem] text-amber-300 font-serif font-bold uppercase tracking-wider">{user.role}</span>
          </div>
        </div>
      </div>

      {/* Metrics Row (4 Columns Grid) mirroring Images 4 and 5 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
        
        {/* Card 1: Total Bookings */}
        <div className="bg-[#0c0c0e]/90 border border-zinc-900 rounded-xl p-5 hover:border-amber-500/10 transition-colors flex items-center gap-4">
          <div className="p-3 bg-purple-950/20 border border-purple-500/10 rounded-lg text-purple-400">
            <Calendar className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <span className="text-[0.62rem] text-zinc-500 block uppercase tracking-wider font-mono">
              Total Bookings
            </span>
            <span className="text-2xl font-serif text-amber-100 font-semibold mt-1 block">
              {totalBookingsCount}
            </span>
            <span className="text-[0.55rem] text-zinc-500 tracking-wide uppercase mt-0.5 block">
              All time
            </span>
          </div>
        </div>

        {/* Card 2: Current Stays */}
        <div className="bg-[#0c0c0e]/90 border border-zinc-900 rounded-xl p-5 hover:border-amber-500/10 transition-colors flex items-center gap-4">
          <div className="p-3 bg-emerald-950/20 border border-emerald-500/10 rounded-lg text-emerald-400">
            <Compass className="w-5 h-5 text-emerald-450" />
          </div>
          <div>
            <span className="text-[0.62rem] text-zinc-400 block uppercase tracking-wider font-mono">
              Current Stays
            </span>
            <span className="text-2xl font-serif text-emerald-400 font-semibold mt-1 block">
              {currentStaysCount}
            </span>
            <span className="text-[0.55rem] text-zinc-500 tracking-wide uppercase mt-0.5 block">
              Active Nights
            </span>
          </div>
        </div>

        {/* Card 3: Pending Reservations */}
        <div className="bg-[#0c0c0e]/90 border border-zinc-900 rounded-xl p-5 hover:border-amber-500/10 transition-colors flex items-center gap-4">
          <div className="p-3 bg-amber-950/20 border border-amber-500/15 rounded-lg text-amber-400">
            <Clock className="w-5 h-5 text-amber-400 animate-pulse" />
          </div>
          <div>
            <span className="text-[0.62rem] text-zinc-400 block uppercase tracking-wider font-mono">
              Pending Holds
            </span>
            <span className="text-2xl font-serif text-amber-400 font-semibold mt-1 block">
              {pendingCount}
            </span>
            <span className="text-[0.55rem] text-zinc-500 tracking-wide uppercase mt-0.5 block">
              Awaiting confirmation
            </span>
          </div>
        </div>

        {/* Card 4: Total Spent Reactively */}
        <div className="bg-[#0c0c0e]/90 border border-zinc-900 rounded-xl p-5 hover:border-amber-500/10 transition-colors flex items-center gap-4">
          <div className="p-3 bg-amber-500/[0.03] border border-amber-500/20 rounded-lg text-amber-400">
            <Coins className="w-5 h-5 text-amber-400" />
          </div>
          <div className="flex-1 truncate">
            <span className="text-[0.62rem] text-zinc-400 block uppercase tracking-wider font-mono">
              Total Spent
            </span>
            <span className="text-2xl font-serif text-amber-300 font-semibold mt-1 block truncate">
              {formatCurrency(totalSpentVal)}
            </span>
            <span className="text-[0.55rem] text-zinc-500 tracking-wide uppercase mt-0.5 block">
              Inn expenses file
            </span>
          </div>
        </div>

      </div>

      {/* "Current Booking" Spotlight Segment precisely mirroring Images 4 and 5 */}
      <div className="mt-8">
        <h3 className="font-serif text-xs tracking-[0.2em] text-amber-500 uppercase font-semibold mb-3.5 flex items-center gap-2">
          <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
          <span>Current Booking Spotlight</span>
        </h3>

        {activeSpotlightBooking ? (
          <div className="bg-[#0b0b0e] border border-zinc-900 rounded-2xl overflow-hidden shadow-2xl relative group">
            {/* Split layout inside spotlight card */}
            <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-5.5 p-5 md:p-6">
              
              {/* Image Column */}
              <div className="md:col-span-4 relative aspect-[16:10] rounded-xl overflow-hidden bg-zinc-950 border border-zinc-900/60 flex-shrink-0">
                <img
                  src={
                    activeSpotlightBooking.roomId === 'golden-griffin'
                      ? getAssetUrl('golden_griffin_suite')
                      : getAssetUrl('moonlight_haven')
                  }
                  alt={activeSpotlightBooking.roomTitle}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
              </div>

              {/* Informational details block */}
              <div className="md:col-span-5 flex flex-col text-left space-y-2">
                <div className="flex items-center gap-3">
                  <h4 className="font-serif text-lg md:text-xl text-amber-200 tracking-wide">
                    {activeSpotlightBooking.roomTitle}
                  </h4>
                  <span className={`inline-flex px-2 py-0.5 text-[0.55rem] font-bold tracking-wider uppercase rounded-full ${
                    activeSpotlightBooking.status === 'Confirmed'
                      ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/20'
                      : 'bg-amber-950/60 text-amber-400 border border-amber-500/20'
                  }`}>
                    {activeSpotlightBooking.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="flex flex-col">
                    <span className="text-[0.62rem] text-zinc-500 uppercase tracking-widest font-mono">Check-In</span>
                    <span className="text-xs text-zinc-300 font-semibold mt-0.5">
                      {activeSpotlightBooking.checkIn}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[0.62rem] text-zinc-500 uppercase tracking-widest font-mono">Check-Out</span>
                    <span className="text-xs text-zinc-300 font-semibold mt-0.5">
                      {activeSpotlightBooking.checkOut}
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-1.5 text-zinc-400 text-xs font-light">
                  <span>👤</span>
                  <span>{activeSpotlightBooking.guests} Adventurer guests registered</span>
                </div>
              </div>

              {/* Cost Detail Overlay on far right side (Image 5 style overlay) */}
              <div className="md:col-span-3 flex flex-col md:items-end justify-center pt-4 md:pt-0 md:border-l md:border-zinc-900/60 md:pl-6 space-y-3">
                <div className="text-left md:text-right">
                  <span className="text-[0.62rem] text-zinc-500 uppercase tracking-widest block font-mono">Spotlight Cost</span>
                  <span className="font-serif text-2xl text-amber-300 font-bold block mt-0.5">
                    {formatCurrency(activeSpotlightBooking.totalCost)}
                  </span>
                  <span className="text-[0.55rem] text-zinc-500 uppercase block font-mono mt-0.5">
                    Secure Booking
                  </span>
                </div>

                <button
                  onClick={() => onSelectRoom(activeSpotlightBooking.roomId)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-purple-950/40 to-indigo-950/40 hover:from-purple-900/50 hover:to-indigo-900/50 text-amber-100 border border-purple-500/20 hover:border-purple-500/40 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5 text-purple-400" />
                </button>
              </div>

            </div>
          </div>
        ) : (
          <div className="bg-[#0b0b0e] border border-zinc-900 border-dashed rounded-2xl py-11 text-center p-6 space-y-4 shadow-xl">
            <span className="text-3xl">🌙</span>
            <div className="space-y-1">
              <h4 className="font-serif text-sm text-zinc-300 tracking-wider font-semibold">
                No Active Quests Logged
              </h4>
              <p className="text-[0.72rem] text-zinc-500 font-light max-w-sm mx-auto">
                No rooms booked under this schedule profile. Click "Browse Chambers" below to secure your next lodgings.
              </p>
            </div>
            <button
              onClick={() => document.getElementById('all-chambers-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-5 py-2 border border-amber-500/20 hover:border-amber-500/50 bg-black/50 text-amber-300 text-xs font-semibold uppercase tracking-wider rounded transition-all cursor-pointer mt-1"
            >
              <span>Browse Chambers Now</span>
            </button>
          </div>
        )}
      </div>

      {/* "Browse Chambers" Section mirroring bottom grids inside image 4 and 5 */}
      <div id="all-chambers-section" className="mt-10 scroll-mt-24">
        
        {/* Section title, search & filtering widgets */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-6 pb-4 border-b border-zinc-900">
          <div>
            <h3 className="font-serif text-xs tracking-[0.25em] text-amber-500 uppercase font-semibold">
              The Inn Sanctuary
            </h3>
            <h2 className="text-xl sm:text-2xl text-amber-100 font-serif tracking-widest mt-1">
              Browse Available Chambers
            </h2>
          </div>

          {/* Search bar inside dashboard */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Category Filter Chips */}
            <div className="flex items-center gap-1.5 p-1 bg-zinc-950 border border-zinc-900 rounded-lg text-[0.68rem] font-mono select-none">
              {['All', 'Premium Suite', 'Hunter Chamber', 'Mystical Lodge'].map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1 rounded transition-colors cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/15'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {category.replace(' ', ' ')}
                </button>
              ))}
            </div>

            {/* Simple TextInput Search */}
            <div className="relative">
              <Search className="absolute inset-y-0 left-3 my-auto w-3.5 h-3.5 text-zinc-500" />
              <input
                type="text"
                placeholder="Search chambers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-zinc-950 border border-zinc-900 focus:border-amber-500/40 text-xs text-amber-100 pl-9 pr-4 py-2 rounded-lg focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Chambers Grid list matching screenshot style exactly */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6.5">
          {filteredRooms.map(room => {
            const isFav = user.favoriteRooms.includes(room.id);
            // Get local computed image
            const imageKey = room.id === 'golden-griffin' ? 'golden_griffin_suite' : (room.id === 'silver-hunter' ? 'silver_hunter_chamber' : (room.id === 'moonlight-haven' ? 'moonlight_haven' : 'golden_griffin_suite'));
            const roomImg = getAssetUrl(imageKey);

            return (
              <div
                key={room.id}
                className="group rounded-xl border border-zinc-900 bg-[#0c0c0e]/80 hover:border-amber-500/20 overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-lg relative"
              >
                {/* Bookmarking Star/Heart Badge on top right corner */}
                <button
                  onClick={() => onToggleFavorite(room.id)}
                  className="absolute top-4 right-4 z-20 p-2.5 bg-zinc-950/85 backdrop-blur-md rounded-lg border border-zinc-800/80 hover:border-amber-500/40 text-zinc-400 hover:text-amber-400 hover:scale-105 select-none transition-all cursor-pointer shadow-md"
                >
                  <Heart className={`w-4 h-4 transition-all ${
                    isFav ? 'text-amber-500 fill-amber-500' : 'text-zinc-500'
                  }`} />
                </button>

                {/* Thumbnail Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-zinc-950 border-b border-zinc-900/40">
                  <img
                    src={roomImg}
                    alt={room.title}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Floor indicator and badge */}
                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 text-[0.58rem] font-bold tracking-wider font-mono uppercase bg-zinc-950/85 text-zinc-400 border border-zinc-800 rounded-md">
                    <MapPin className="w-3 h-3 text-amber-500" />
                    <span>{room.floor}</span>
                  </span>

                  {/* Rating Label top-left */}
                  <div className="absolute top-4 left-4 flex items-center gap-1 px-2.5 py-1 text-[0.6rem] font-serif font-semibold bg-zinc-950/90 text-amber-300 border border-amber-500/10 rounded-md">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span>{room.rating}</span>
                  </div>
                </div>

                {/* Description details */}
                <div className="p-5.5 flex flex-col flex-1 justify-between">
                  <div>
                    <span className="text-[0.6rem] tracking-[0.16em] uppercase font-serif text-amber-500 block mb-1">
                      {room.category}
                    </span>
                    <h3 className="font-serif text-base text-amber-100 tracking-wide font-medium">
                      {room.title}
                    </h3>
                    <p className="text-xs text-zinc-500 mt-2 leading-relaxed font-light line-clamp-2">
                      {room.description}
                    </p>
                  </div>

                  <div className="mt-5.5 pt-4.5 border-t border-zinc-900 flex items-center justify-between">
                    <div>
                      <span className="text-[0.58rem] text-zinc-500 tracking-wider block font-mono uppercase">
                        Rate per Night
                      </span>
                      <span className="font-serif text-base text-amber-300 font-semibold block mt-0.5">
                        {formatCurrency(room.price)}
                      </span>
                    </div>

                    <button
                      onClick={() => onSelectRoom(room.id)}
                      className="px-4.5 py-2.5 bg-[#1b1b1f] hover:bg-gradient-to-r hover:from-purple-950/30 hover:to-indigo-950/30 text-amber-100 border border-zinc-800 hover:border-amber-500/30 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all cursor-pointer"
                    >
                      View Room
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {filteredRooms.length === 0 && (
          <div className="text-center py-16 border border-dashed border-zinc-850 rounded-xl mt-6 p-6 space-y-2">
            <span className="text-2xl text-zinc-500">🛡️</span>
            <h4 className="text-sm font-serif text-zinc-300">No Chambers Match Your Query</h4>
            <p className="text-[0.72rem] text-zinc-500 max-w-sm mx-auto font-light">
              We couldn't locate any lodging chambers matching your text or filter tags. Broaden your search parameters.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
