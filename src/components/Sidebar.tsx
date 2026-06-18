/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LayoutDashboard, Compass, CalendarRange, UserCheck, LogOut, Flame } from 'lucide-react';
import GoldLogo from './GoldLogo';
import { AppView, User } from '../types';

interface SidebarProps {
  currentView: AppView;
  setView: (view: AppView, scrollToChambers?: boolean) => void;
  user: User;
  onLogout: () => void;
}

export default function Sidebar({ currentView, setView, user, onLogout }: SidebarProps) {
  const isAdmin = user.role === 'Administrator' || user.email === 'admin';

  const menuItems = isAdmin
    ? [
        {
          id: 'admin-dashboard' as AppView,
          label: 'Dashboard',
          icon: LayoutDashboard,
        },
        {
          id: 'admin-chambers' as AppView,
          label: 'Manage Chambers',
          icon: Compass,
        },
        {
          id: 'admin-reservations' as AppView,
          label: 'Manage Reservations',
          icon: CalendarRange,
        }
      ]
    : [
        {
          id: 'dashboard' as AppView,
          label: 'Dashboard',
          icon: LayoutDashboard,
        },
        {
          id: 'dashboard' as AppView, // We can anchor down to rooms inside dashboard view
          subId: 'browse-chambers',
          label: 'Browse Chambers',
          icon: Compass,
        },
        {
          id: 'my-bookings' as AppView,
          label: 'My Bookings',
          icon: CalendarRange,
        },
        {
          id: 'profile' as AppView,
          label: 'Profile',
          icon: UserCheck,
        }
      ];

  const handleItemClick = (item: typeof menuItems[0]) => {
    if (!isAdmin && item.subId === 'browse-chambers') {
      setView(item.id, true);
    } else {
      setView(item.id);
    }
  };

  const isMenuItemActive = (item: typeof menuItems[0]) => {
    if (!isAdmin && item.subId === 'browse-chambers') {
      return currentView === 'chamber-details'; // Details belongs strictly to chambers browsing
    }
    
    // Otherwise match view directly
    return currentView === item.id && currentView !== 'chamber-details';
  };

  return (
    <aside className="w-64 max-lg:hidden flex-shrink-0 bg-gradient-to-b from-[#0c0c0e] via-[#09090b] to-[#040405] border-r border-amber-500/10 flex flex-col justify-between py-8 px-4 h-[calc(100vh-5rem)] sticky top-20 shadow-[4px_0_24px_rgba(0,0,0,0.8)] z-30">
      {/* Upper Section */}
      <div className="flex flex-col gap-6 text-left">
        {isAdmin && (
          <div className="text-[0.62rem] font-bold tracking-[0.2em] text-purple-450 font-serif uppercase px-4 select-none">
            Admin Panel
          </div>
        )}
        {/* Navigation Items list */}
        <nav className="flex flex-col gap-1.5 font-serif text-[0.85rem] tracking-[0.14em] uppercase">
          {menuItems.map((item, index) => {
            const ActiveIcon = item.icon;
            const active = isMenuItemActive(item);

            return (
              <button
                key={index}
                onClick={() => handleItemClick(item)}
                className={`flex items-center gap-4.5 px-4 py-3.5 rounded-lg transition-all text-left cursor-pointer group ${
                  active
                    ? 'bg-gradient-to-r from-purple-950/40 to-indigo-950/40 border border-purple-500/25 text-amber-200'
                    : 'text-zinc-400 hover:text-amber-100/90 hover:bg-zinc-900/30 border border-transparent'
                }`}
              >
                <ActiveIcon className={`w-4.5 h-4.5 transition-transform group-hover:scale-110 ${
                  active ? 'text-purple-400' : 'text-zinc-500 group-hover:text-amber-400'
                }`} />
                <span>{item.label}</span>
                {active && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]"></span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Atmospheric RPG Guild Crest & Details at the bottom of sidebar mirroring screenshot */}
      <div className="flex flex-col gap-4">
        {/* Crest display panel nested border */}
        <div className="relative p-5 bg-zinc-950/80 border border-amber-500/10 rounded-xl overflow-hidden shadow-[inset_0_2px_10px_rgba(0,0,0,0.9)] flex flex-col items-center text-center group">
          {/* Subtle burning flame effect behind the crest banner */}
          <div className="absolute -bottom-10 inset-x-0 h-20 bg-amber-500/5 blur-xl group-hover:bg-amber-500/10 transition-colors"></div>
          
          <div className="w-12 h-16 border-t font-sans border-x border-amber-500/25 relative flex flex-col items-center justify-center rounded-b-md bg-zinc-900">
            {/* Guild crest banner icon */}
            <Flame className="w-6 h-6 text-amber-500/80 animate-pulse-slow" />
            <div className="absolute top-[3px] w-full text-center text-[0.38rem] tracking-widest text-zinc-500 select-none uppercase font-serif">
              INN
            </div>
            <div className="absolute bottom-1 w-3 h-0.5 bg-amber-500/40"></div>
          </div>
          
          <h4 className="mt-3 text-[0.68rem] tracking-[0.2em] uppercase font-serif text-amber-100/80">
            The Safe Haven
          </h4>
          <p className="text-[0.6rem] text-zinc-500 leading-relaxed max-w-xs mt-1">
            "No swords drawn inside the dining hall."
          </p>
        </div>

        {/* Separator line */}
        <div className="h-[1px] bg-gradient-to-r from-transparent via-amber-500/10 to-transparent my-1"></div>

        {/* Dedicated Logout Trigger */}
        <button
          onClick={onLogout}
          className="flex items-center gap-4.5 px-4 py-3 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-red-950/10 transition-all text-left cursor-pointer group font-serif text-[0.82rem] tracking-[0.16em] uppercase"
        >
          <LogOut className="w-4.5 h-4.5 text-zinc-500 group-hover:text-red-400 group-hover:-translate-x-0.5 transition-transform" />
          <span>LOGOUT</span>
        </button>
      </div>
    </aside>
  );
}
