/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, ShieldCheck, Swords, Soup, Coins, Star, MapPin, Compass } from 'lucide-react';
import { AppView, Room } from '../types';
import { getAssetUrl, formatCurrency } from '../utils';

interface LandingViewProps {
  rooms: Room[];
  setView: (view: AppView) => void;
  onSelectRoom: (roomId: string) => void;
  userLoggedIn: boolean;
}

export default function LandingView({ rooms, setView, onSelectRoom, userLoggedIn }: LandingViewProps) {
  // Let's scroll to Rooms segment when matching button triggers
  const scrollToChambers = () => {
    document.getElementById('browse-chambers-anchor')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="landing-page-container" className="flex flex-col min-h-screen bg-zinc-950 text-amber-100/90 font-sans">
      
      {/* Hero Section with Backdrop Tavern Image */}
      <section className="relative min-h-[92vh] flex items-center justify-start overflow-hidden">
        {/* Massive Tavern Backdrop with Vignette Layer */}
        <div className="absolute inset-0 z-0">
          <img
            src={getAssetUrl('guild-haven-tavern')}
            alt="Guild Haven Adventurer's Inn at Night"
            className="w-full h-full object-cover object-right saturate-[1.1] scale-105 animate-pulse-slow"
            referrerPolicy="no-referrer"
          />
          {/* Deep dark gradient overlays to mirror the exact contrast in Image 1 */}
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/70 to-transparent max-md:bg-zinc-950/90"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/40"></div>
          {/* radial dark shade */}
          <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.95)]"></div>
        </div>

        {/* Hero Copy (Left Centered Content) */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 flex flex-col items-start text-left">
          <div className="max-w-xl md:max-w-2xl">
            {/* Title Block with luxurious typography pairing */}
            <h2 className="font-serif font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-5xl tracking-[0.2em] uppercase text-zinc-300 drop-shadow-md">
              Your Adventure
            </h2>
            <h1 className="font-serif font-bold text-5xl sm:text-6xl md:text-7xl lg:text-7xl tracking-[0.1em] uppercase text-amber-400 mt-2 leading-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] filter">
              Begins Here
            </h1>

            {/* Custom Golden Emblem Divider */}
            <div className="flex items-center gap-4 my-6">
              <span className="h-[1px] w-20 bg-gradient-to-r from-transparent to-amber-500/60"></span>
              <span className="text-amber-500 text-xs tracking-widest font-serif font-normal flex items-center gap-1.5 select-none">
                ❮ ⬥ ❯
              </span>
              <span className="h-[1px] w-20 bg-gradient-to-l from-transparent to-amber-500/60"></span>
            </div>

            {/* Subtitle paragraph */}
            <p className="font-light text-zinc-400 text-base sm:text-lg leading-relaxed mb-10 drop-shadow-sm max-w-lg">
              Rest in comfort, dine like royalty, and prepare for your next quest at Guild Haven. A home for every adventurer.
            </p>

            {/* CTA Action Buttons matching Image 1 */}
            <div className="flex flex-wrap items-center gap-4.5">
              <button
                onClick={() => setView(userLoggedIn ? 'dashboard' : 'login')}
                className="group relative flex items-center gap-3 px-8 py-4.5 bg-[#1e1333] border border-amber-500/25 hover:border-amber-500/65 text-amber-100 font-serif text-[0.88rem] uppercase tracking-[0.16em] rounded shadow-[0_4px_30px_rgba(30,19,51,0.6)] cursor-pointer overflow-hidden transition-all duration-300"
              >
                <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="font-semibold tracking-[0.2em]">Book a Room</span>
                <ArrowRight className="w-4 h-4 text-amber-400 group-hover:translate-x-1.5 transition-transform" />
              </button>

              <button
                onClick={scrollToChambers}
                className="group flex items-center gap-3 px-8 py-4.5 border border-amber-500/25 hover:border-amber-500/70 bg-black/30 hover:bg-black/50 text-amber-100/90 hover:text-amber-100 font-serif text-[0.88rem] uppercase tracking-[0.16em] rounded transition-all duration-300 cursor-pointer"
              >
                <span className="tracking-[0.2em]">Explore Rooms</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features bento banner block at the bottom of hero matching first screenshot */}
      <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-[-8vh] pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-amber-500/10 rounded-2xl bg-zinc-950/70 backdrop-blur-xl divide-y sm:divide-y-0 lg:divide-x divide-amber-500/10 shadow-[0_12px_40px_rgba(0,0,0,0.9)] overflow-hidden">
          
          {/* Card 1: Comfortable Stays */}
          <div className="p-6 md:p-8 flex items-start gap-4 hover:bg-zinc-900/10 transition-colors">
            <div className="flex-shrink-0 p-3.5 bg-amber-500/[0.03] border border-amber-500/20 rounded-xl">
              <ShieldCheck className="w-6 h-6 text-amber-500" />
            </div>
            <div className="flex flex-col text-left">
              <h3 className="font-serif font-semibold text-xs tracking-[0.15em] text-amber-500 uppercase">
                Comfortable Stays
              </h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed font-light">
                Cozy rooms and premium amenities for a perfect rest.
              </p>
            </div>
          </div>

          {/* Card 2: Built For Adventurers */}
          <div className="p-6 md:p-8 flex items-start gap-4 hover:bg-zinc-900/10 transition-colors">
            <div className="flex-shrink-0 p-3.5 bg-amber-500/[0.03] border border-amber-500/20 rounded-xl">
              <Swords className="w-6 h-6 text-amber-500" />
            </div>
            <div className="flex flex-col text-left">
              <h3 className="font-serif font-semibold text-xs tracking-[0.15em] text-amber-500 uppercase">
                Built For Adventurers
              </h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed font-light">
                Everything you need before your next quest.
              </p>
            </div>
          </div>

          {/* Card 3: Great Amenities */}
          <div className="p-6 md:p-8 flex items-start gap-4 hover:bg-zinc-900/10 transition-colors">
            <div className="flex-shrink-0 p-3.5 bg-amber-500/[0.03] border border-amber-500/20 rounded-xl">
              <Soup className="w-6 h-6 text-amber-500" />
            </div>
            <div className="flex flex-col text-left">
              <h3 className="font-serif font-semibold text-xs tracking-[0.15em] text-amber-500 uppercase">
                Great Amenities
              </h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed font-light">
                Enjoy delicious meals, warm baths, and exceptional service.
              </p>
            </div>
          </div>

          {/* Card 4: Best Prices */}
          <div className="p-6 md:p-8 flex items-start gap-4 hover:bg-zinc-900/10 transition-colors">
            <div className="flex-shrink-0 p-3.5 bg-amber-500/[0.03] border border-amber-500/20 rounded-xl">
              <Coins className="w-6 h-6 text-amber-500" />
            </div>
            <div className="flex flex-col text-left">
              <h3 className="font-serif font-semibold text-xs tracking-[0.15em] text-amber-500 uppercase">
                Best Prices
              </h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed font-light">
                Quality stays at the most affordable rates.
              </p>
            </div>
          </div>

        </div>

        {/* Gold Diamond ornament divider matching screenshots */}
        <div className="flex items-center gap-4 justify-center mt-12 py-4">
          <span className="h-[1px] w-32 bg-gradient-to-r from-transparent to-amber-500/30"></span>
          <span className="text-amber-500/60 text-[0.6rem] tracking-widest leading-none font-serif select-none">
            ❮ ⬥ ❯
          </span>
          <span className="h-[1px] w-32 bg-gradient-to-l from-transparent to-amber-500/30"></span>
        </div>
      </section>

      {/* Embedded Chambers Browser segment directly into the landing to let visitors check out the rooms */}
      <section id="browse-chambers-anchor" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 border-b border-zinc-900 pb-5">
          <div>
            <span className="text-amber-500 tracking-[0.25em] text-xs font-serif uppercase">
              The Sanctuary
            </span>
            <h2 className="text-3xl text-amber-100 font-serif tracking-widest mt-1">
              Browse Chambers
            </h2>
          </div>
          <button
            onClick={() => setView(userLoggedIn ? 'dashboard' : 'login')}
            className="flex items-center gap-2 text-xs font-semibold tracking-wide text-amber-400 hover:text-amber-300 transition-colors cursor-pointer self-start sm:self-center"
          >
            <span>View All Chambers</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Chambers Showcase Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.slice(0, 3).map((room, idx) => {
            // Get local computed images
            const imageKey = room.id === 'golden-griffin' ? 'golden_griffin_suite' : (room.id === 'silver-hunter' ? 'silver_hunter_chamber' : 'moonlight_haven');
            const roomImg = getAssetUrl(imageKey);

            return (
              <div
                key={room.id}
                className="group rounded-xl border border-zinc-900 bg-zinc-950/40 hover:border-amber-500/20 overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-lg"
              >
                {/* Room Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900 border-b border-zinc-900/60">
                  <img
                    src={roomImg}
                    alt={room.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category Badge overlay styled precisely like the screenshot */}
                  <span className="absolute top-4 left-4 inline-flex px-2.5 py-1 text-[0.65rem] font-semibold font-serif uppercase tracking-wider bg-zinc-950/80 text-amber-400 border border-amber-500/10 rounded-md">
                    {room.category}
                  </span>
                  {/* Rating Badge overlay */}
                  <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1 text-[0.65rem] font-bold bg-zinc-950/80 text-amber-300 border border-amber-500/10 rounded-md">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span>{room.rating}</span>
                  </div>
                </div>

                {/* Card description details */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-lg text-amber-100 tracking-wide group-hover:text-amber-300 transition-colors">
                        {room.title}
                      </h3>
                      <span className="text-[0.62rem] text-zinc-500 tracking-wide uppercase flex items-center gap-1 font-mono">
                        <MapPin className="w-3 h-3 text-amber-500" />
                        {room.floor}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-2 leading-relaxed font-light line-clamp-2">
                      {room.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-zinc-900 flex items-center justify-between">
                    <div>
                      <span className="text-[0.65rem] text-zinc-500 uppercase tracking-widest block font-mono">
                        Rate per Night
                      </span>
                      <span className="font-serif text-lg text-amber-300 font-medium">
                        {formatCurrency(room.price)}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        if (userLoggedIn) {
                          onSelectRoom(room.id);
                        } else {
                          setView('login');
                        }
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-zinc-950 to-zinc-900 hover:from-purple-950/45 hover:to-indigo-950/45 text-amber-100 border border-zinc-850 hover:border-amber-500/30 text-xs font-semibold uppercase tracking-wider rounded transition-all cursor-pointer"
                    >
                      View Room
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* About Section */}
      <section id="about-section" className="py-20 border-t border-zinc-900 bg-zinc-950/30 w-full text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Description Copy */}
            <div className="space-y-6">
              <span className="text-amber-500 tracking-[0.25em] text-xs font-serif uppercase">
                The Legend
              </span>
              <h2 className="text-3xl sm:text-4xl text-amber-100 font-serif tracking-widest leading-tight">
                Established for Heroes Since the First Age
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed font-light">
                Located on the neutral threshold where the Whispering Woods meet the High Peaks of Eloria, Guild Haven has served as a safe haven of tranquility and kinship for rangers, sorcerers, paladins, and traders alike.
              </p>
              <p className="text-sm text-zinc-400 leading-relaxed font-light">
                Our chambers are fortified against spell attacks, enchanted with soothing thermal elements, and supplied with fine elixirs from the cellars below. Whether you are resting off dragon-burns or studying ancient maps for tomorrow's quest, our rooms offer perfect sanctuary.
              </p>
              
              <div className="pt-4 flex flex-wrap items-center gap-8">
                <div className="flex flex-col">
                  <span className="text-2xl text-amber-400 font-serif">120+</span>
                  <span className="text-[0.62rem] text-zinc-500 tracking-wider uppercase font-mono mt-1">Daily Stays</span>
                </div>
                <div className="w-[1px] h-10 bg-zinc-800"></div>
                <div className="flex flex-col">
                  <span className="text-2xl text-amber-400 font-serif">10,000+</span>
                  <span className="text-[0.62rem] text-zinc-500 tracking-wider uppercase font-mono mt-1">Quests Completed</span>
                </div>
                <div className="w-[1px] h-10 bg-zinc-800"></div>
                <div className="flex flex-col">
                  <span className="text-2xl text-amber-400 font-serif">180</span>
                  <span className="text-[0.62rem] text-zinc-500 tracking-wider uppercase font-mono mt-1">Year-old Recipe Ale</span>
                </div>
              </div>
            </div>

            {/* Shield and Sword graphic visual display inside clean card */}
            <div className="relative p-1 border border-amber-500/10 rounded-2xl overflow-hidden bg-zinc-950 shadow-2xl">
              <img
                src={getAssetUrl('golden-griffin-main')}
                alt="Inn interior"
                className="w-full h-auto object-cover rounded-xl opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-zinc-950/90 backdrop-blur border border-amber-500/10 rounded-xl">
                <h4 className="font-serif text-sm text-amber-100 tracking-wide">
                  "No blade shall be unsheathed within the hearth's glow."
                </h4>
                <p className="text-[0.68rem] text-amber-500 uppercase mt-1 font-semibold tracking-wider font-mono">
                  - Inner Circle Decree #4
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact-section" className="py-16 border-t border-zinc-900 w-full text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <span className="text-amber-500 tracking-[0.25em] text-xs font-serif uppercase">
              Send a Raven
            </span>
            <h2 className="text-3xl text-amber-100 font-serif tracking-widest">
              Contact Our Barkeeper
            </h2>
            <p className="text-xs text-zinc-400 max-w-lg mx-auto font-light leading-relaxed">
              Have a special caravan request, booking inquiry, or want to host a guild meeting? Leave a message or write to our keeper.
            </p>
            
            <form onSubmit={(e) => { e.preventDefault(); alert("Your raven message has been sent to the barkeeper's desk!"); }} className="mt-8 flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                placeholder="Enter your explorer log-email..."
                className="flex-1 bg-zinc-900 border border-zinc-800 px-4 py-3 text-xs text-amber-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500/50 rounded-lg"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#1e1333] border border-amber-500/20 text-amber-100 hover:border-amber-500/60 font-serif tracking-widest text-xs uppercase rounded-lg transition-colors cursor-pointer"
              >
                Send Raven
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer matching login page format */}
      <footer className="border-t border-zinc-900/80 bg-zinc-950/60 py-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-zinc-500">
          <div className="flex items-center gap-3">
            <span className="text-amber-500">🛡️</span>
            <span>© 2026 Guild Haven Adventurer's Inn. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-5 font-mono text-[0.62rem] uppercase tracking-widest">
            <a href="#" className="hover:text-amber-400">Privacy Policy</a>
            <span>|</span>
            <a href="#" className="hover:text-amber-400">Terms of Service</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
