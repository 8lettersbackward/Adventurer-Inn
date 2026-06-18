/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { UserCheck, Shield, KeyRound, Sparkles, BookOpen, Swords, Heart, Sun, Moon } from 'lucide-react';
import { User, Room } from '../types';
import { getAssetUrl, formatCurrency } from '../utils';
import UserAvatar from './UserAvatar';

interface ProfileViewProps {
  user: User;
  rooms: Room[];
  theme: 'dark' | 'light';
  onToggleTheme: (theme: 'dark' | 'light') => void;
  onUpdateUser: (updatedUser: User) => void;
  onSelectRoom: (roomId: string) => void;
}

export default function ProfileView({ user, rooms, theme, onToggleTheme, onUpdateUser, onSelectRoom }: ProfileViewProps) {
  const [name, setName] = React.useState(user.name);
  const [email, setEmail] = React.useState(user.email);
  const [role, setRole] = React.useState(user.role);
  const [savedSuccess, setSavedSuccess] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...user,
      name,
      email,
      role
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  // Get favorites from id list
  const favoriteRoomsData = rooms.filter(room => user.favoriteRooms.includes(room.id));

  return (
    <div className="flex-1 py-8 px-4 sm:px-6 md:px-8 bg-[#030304] text-zinc-100 overflow-y-auto h-full text-left font-sans">
      
      {/* Title */}
      <div className="pb-6 border-b border-zinc-900/80">
        <h2 className="font-serif text-2.5xl sm:text-3xl text-amber-100 font-semibold tracking-wide">
          Adventurer Profile
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 font-light">
          Manage your guild record, character status and bookmark listings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
        
        {/* Left Side: Character Stats and settings */}
        <div className="lg:col-span-7 bg-[#0b0b0e] border border-zinc-900 rounded-2xl p-6 sm:p-8 shadow-xl">
          <h3 className="font-serif text-xs tracking-[0.2em] text-amber-500 uppercase font-semibold mb-6 flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-amber-500" />
            <span>Guild Ledger Record</span>
          </h3>

          {savedSuccess && (
            <div className="mb-5 p-3.5 bg-emerald-950/20 border border-emerald-900/20 text-xs text-emerald-400 rounded-lg text-center flex items-center justify-center gap-2">
              <span>⚡</span>
              <span>Guild ledger updated successfully! Your credentials has been written.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Avatar Section */}
            <div className="flex items-center gap-5 pb-5 border-b border-zinc-900 text-left">
              <div className="relative">
                <UserAvatar
                  avatarUrl={user.avatar}
                  name={user.name}
                  className="w-16 h-16 border-2 border-amber-500/30"
                />
              </div>
              <div className="space-y-1">
                <span className="text-[0.62rem] text-zinc-500 font-mono uppercase tracking-widest block">Character Persona</span>
                <h4 className="font-serif text-base text-amber-100 font-bold">{user.name}</h4>
                <p className="text-xs text-amber-500 font-medium tracking-wide font-mono uppercase">{user.role}</p>
              </div>
            </div>

            {/* Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 text-left">
                <label className="text-[0.68rem] font-semibold tracking-wider text-zinc-400 uppercase font-mono block select-none">
                  Character Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-[#060607] border border-zinc-805 text-xs text-amber-100 rounded-lg p-3 focus:outline-none focus:border-amber-500/40"
                />
              </div>

              <div className="space-y-1.5 text-left">
                <label className="text-[0.68rem] font-semibold tracking-wider text-zinc-400 uppercase font-mono block select-none">
                  Guild Ledger Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-[#060607] border border-zinc-805 text-xs text-amber-100 rounded-lg p-3 focus:outline-none focus:border-amber-500/40"
                />
              </div>
            </div>

            {/* Role / Rank Selector */}
            <div className="space-y-1.5 text-left">
              <label className="text-[0.68rem] font-semibold tracking-wider text-zinc-400 uppercase font-mono block select-none">
                Adventurer Roster Rank Class
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full bg-[#060607] border border-zinc-805 text-xs text-amber-200 rounded-lg p-3 focus:outline-none focus:border-amber-500/40 cursor-pointer"
              >
                <option value="Novice Explorer">Novice Explorer</option>
                <option value="Elite Adventurer">Elite Adventurer</option>
                <option value="Legendary Champion">Legendary Champion</option>
                <option value="High Wizard Archmage">High Wizard Archmage</option>
                <option value="Elder Barkeeper Companion">Elder Barkeeper Companion</option>
              </select>
            </div>

            {/* Submit save */}
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3.5 bg-[#1e1333] border border-amber-500/25 hover:border-amber-500/60 text-amber-100 font-serif text-xs font-semibold uppercase tracking-[0.16em] rounded-lg transition-colors cursor-pointer"
            >
              Update Ledger Profile
            </button>
          </form>

        </div>

        {/* Right Side: Saved Chambers Bookmarks & Appearance Theme */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-[#0b0b0e] border border-zinc-900 rounded-2xl p-6 shadow-xl text-left">
            <h3 className="font-serif text-xs tracking-[0.2em] text-amber-500 uppercase font-semibold mb-4 flex items-center gap-2">
              <Heart className="w-4 h-4 text-amber-500" />
              <span>Bookmarked Chambers ({favoriteRoomsData.length})</span>
            </h3>

            {favoriteRoomsData.length > 0 ? (
              <div className="space-y-4 divide-y divide-zinc-900/60">
                {favoriteRoomsData.map((room, idx) => (
                  <div
                    key={room.id}
                    onClick={() => onSelectRoom(room.id)}
                    className={`flex items-center gap-3.5 cursor-pointer group ${
                      idx > 0 ? 'pt-4' : ''
                    }`}
                  >
                    <div className="w-16 h-12 rounded-lg overflow-hidden bg-zinc-950 border border-zinc-900 flex-shrink-0">
                      <img
                        src={getAssetUrl(room.id === 'golden-griffin' ? 'golden_griffin_suite' : 'moonlight_haven')}
                        alt={room.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-serif font-semibold text-amber-100 group-hover:text-amber-300 transition-colors truncate">
                        {room.title}
                      </h4>
                      <p className="text-[0.68rem] text-zinc-500 mt-0.5 font-mono">
                        {room.floor} • <span className="text-amber-500/90">{formatCurrency(room.price)}/N</span>
                      </p>
                    </div>
                    <span className="text-zinc-600 font-serif text-xs group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all">➔</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-zinc-500 text-xs font-light">
                No bookmarked chambers recorded. Tap heart-shaped crests on room cards to save favorites!
              </div>
            )}
          </div>

          {/* Theme Customization Card */}
          <div className="bg-[#0b0b0e] border border-zinc-900 rounded-2xl p-6 shadow-xl text-left">
            <h3 className="font-serif text-xs tracking-[0.2em] text-amber-500 uppercase font-semibold mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Theme Appearance</span>
            </h3>
            <p className="text-[0.7rem] text-zinc-400 mb-5 leading-relaxed font-light">
              Toggle between the starry Midnight Castle theme or the warm, sunny Hearthside Parchment scroll theme.
            </p>
            <div className="grid grid-cols-2 gap-3.5">
              <button
                type="button"
                onClick={() => onToggleTheme('dark')}
                className={`py-4 px-3 rounded-xl border flex flex-col items-center gap-2.5 transition-all duration-300 cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-amber-500/10 border-amber-500/40 text-amber-100 shadow-[0_0_15px_rgba(245,158,11,0.05)]'
                    : 'bg-[#060607]/60 border-zinc-900 text-zinc-400 hover:border-zinc-800 hover:text-zinc-200'
                }`}
              >
                <div className="p-2 rounded-full bg-zinc-900/80">
                  <Moon className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-center">
                  <span className="block text-xs font-semibold font-serif">Midnight Dark</span>
                  <span className="text-[0.62rem] text-zinc-500 block mt-0.5 font-mono">Quiet Sanctum</span>
                </div>
              </button>
              <button
                type="button"
                onClick={() => onToggleTheme('light')}
                className={`py-4 px-3 rounded-xl border flex flex-col items-center gap-2.5 transition-all duration-300 cursor-pointer ${
                  theme === 'light'
                    ? 'bg-amber-500/10 border-amber-500/50 text-amber-900 shadow-[0_0_15px_rgba(245,158,11,0.05)]'
                    : 'bg-[#060607]/60 border-zinc-900 text-zinc-400 hover:border-zinc-800 hover:text-zinc-200'
                }`}
              >
                <div className="p-2 rounded-full bg-zinc-900/80">
                  <Sun className="w-4 h-4 text-amber-500" />
                </div>
                <div className="text-center">
                  <span className="block text-xs font-semibold font-serif">Hearthside Light</span>
                  <span className="text-[0.62rem] text-zinc-500 block mt-0.5 font-mono">Sunny Parchment</span>
                </div>
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
