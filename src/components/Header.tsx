/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LogIn, Menu, X, Bell, User as UserIcon, ShieldAlert } from 'lucide-react';
import GoldLogo from './GoldLogo';
import { AppView, User } from '../types';
import { getAssetUrl } from '../utils';
import UserAvatar from './UserAvatar';

interface HeaderProps {
  currentView: AppView;
  setView: (view: AppView, scrollToChambers?: boolean) => void;
  user: User | null;
  onLogout: () => void;
  onOpenNotifications?: () => void;
  notificationsCount?: number;
}

export default function Header({
  currentView,
  setView,
  user,
  onLogout,
  onOpenNotifications,
  notificationsCount = 2
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string>('home');
  const isManualScroll = React.useRef(false);
  const isAdmin = user && (user.role === 'Administrator' || user.email === 'admin');
  const scrollTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  const selectSectionManual = (section: string) => {
    setActiveSection(section);
    isManualScroll.current = true;
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }
    scrollTimeoutRef.current = setTimeout(() => {
      isManualScroll.current = false;
    }, 1200); // 1.2s covers standard smooth scroll duration safely
  };

  React.useEffect(() => {
    const handleScroll = () => {
      if (isManualScroll.current) return;
      const scrollPosition = window.scrollY + 250;

      if (!user) {
        if (currentView === 'landing') {
          const browseChambers = document.getElementById('browse-chambers-anchor');
          const aboutSec = document.getElementById('about-section');
          const contactSec = document.getElementById('contact-section');

          if (contactSec && scrollPosition >= contactSec.offsetTop) {
            setActiveSection('contact');
          } else if (aboutSec && scrollPosition >= aboutSec.offsetTop) {
            setActiveSection('about');
          } else if (browseChambers && scrollPosition >= browseChambers.offsetTop) {
            setActiveSection('rooms');
          } else {
            setActiveSection('home');
          }
        } else {
          setActiveSection('home');
        }
      } else {
        if (currentView === 'dashboard') {
          const allChambersSec = document.getElementById('all-chambers-section');
          if (allChambersSec && scrollPosition >= allChambersSec.offsetTop) {
            setActiveSection('chambers');
          } else {
            setActiveSection('dashboard');
          }
        } else if (currentView === 'my-bookings') {
          setActiveSection('bookings');
        } else if (currentView === 'profile') {
          setActiveSection('profile');
        } else if (currentView === 'chamber-details') {
          setActiveSection('chambers');
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run initially
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, [currentView, user]);

  const handleNavClick = (view: AppView, scrollToChambers?: boolean) => {
    setView(view, scrollToChambers);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-zinc-950/85 backdrop-blur-md border-b border-amber-500/10 shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Left Side: Brand Logo */}
        <div className="cursor-pointer" onClick={() => handleNavClick(user ? 'dashboard' : 'landing')}>
          <GoldLogo />
        </div>

        {/* Center Nav Link options: show standard links if logged out */}
        <nav className="hidden md:flex items-center gap-8 text-[0.82rem] tracking-[0.16em] uppercase font-serif">
          {!user && (
            <>
              <button
                onClick={() => {
                  handleNavClick('landing');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  selectSectionManual('home');
                }}
                className={`relative py-2 transition-colors cursor-pointer ${
                  activeSection === 'home' && currentView === 'landing'
                    ? 'text-amber-300 font-semibold font-serif'
                    : 'text-zinc-400 hover:text-amber-100'
                }`}
              >
                Home
                {activeSection === 'home' && currentView === 'landing' && (
                  <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[0.55rem] text-amber-500 font-sans whitespace-nowrap">
                    🗲 ⬥ 🗲
                  </span>
                )}
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById('browse-chambers-anchor');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                    selectSectionManual('rooms');
                  } else {
                    handleNavClick('landing');
                    setTimeout(() => {
                      document.getElementById('browse-chambers-anchor')?.scrollIntoView({ behavior: 'smooth' });
                      selectSectionManual('rooms');
                    }, 100);
                  }
                }}
                className={`relative py-2 transition-colors cursor-pointer ${
                  activeSection === 'rooms' && currentView === 'landing'
                    ? 'text-amber-300 font-semibold font-serif'
                    : 'text-zinc-400 hover:text-amber-100'
                }`}
              >
                Rooms
                {activeSection === 'rooms' && currentView === 'landing' && (
                  <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[0.55rem] text-amber-500 font-sans whitespace-nowrap">
                    🗲 ⬥ 🗲
                  </span>
                )}
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById('about-section');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                    selectSectionManual('about');
                  } else {
                    handleNavClick('landing');
                    setTimeout(() => {
                      document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' });
                      selectSectionManual('about');
                    }, 100);
                  }
                }}
                className={`relative py-2 transition-colors cursor-pointer ${
                  activeSection === 'about' && currentView === 'landing'
                    ? 'text-amber-300 font-semibold font-serif'
                    : 'text-zinc-400 hover:text-amber-100'
                }`}
              >
                About Us
                {activeSection === 'about' && currentView === 'landing' && (
                  <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[0.55rem] text-amber-500 font-sans whitespace-nowrap">
                    🗲 ⬥ 🗲
                  </span>
                )}
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById('contact-section');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                    selectSectionManual('contact');
                  } else {
                    handleNavClick('landing');
                    setTimeout(() => {
                      document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
                      selectSectionManual('contact');
                    }, 100);
                  }
                }}
                className={`relative py-2 transition-colors cursor-pointer ${
                  activeSection === 'contact' && currentView === 'landing'
                    ? 'text-amber-300 font-semibold font-serif'
                    : 'text-zinc-400 hover:text-amber-100'
                }`}
              >
                Contact
                {activeSection === 'contact' && currentView === 'landing' && (
                  <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[0.55rem] text-amber-500 font-sans whitespace-nowrap">
                    🗲 ⬥ 🗲
                  </span>
                )}
              </button>
            </>
          )}
        </nav>

        {/* Right Side: LOGIN action (logged out) or user controls (logged in) */}
        <div className="hidden md:flex items-center gap-4">
          {!user ? (
            <button
              onClick={() => handleNavClick('login')}
              className="group relative flex items-center gap-2 px-5 py-2 border border-zinc-700 hover:border-amber-500/70 bg-gradient-to-r from-zinc-950 to-zinc-900 text-amber-100/90 hover:text-amber-100 font-serif text-sm uppercase tracking-wider rounded-md overflow-hidden transition-all shadow-[0_4px_15px_rgba(0,0,0,0.5)] cursor-pointer"
            >
              {/* Gold border flash */}
              <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <LogIn className="w-4 h-4 text-amber-500 group-hover:translate-x-0.5 transition-transform" />
              <span>Login</span>
            </button>
          ) : (
            <div className="flex items-center gap-4">
              {/* Notification icon matching Image 4 */}
              <button
                onClick={onOpenNotifications}
                className="notification-toggle-button relative p-2 text-zinc-400 hover:text-amber-100 bg-zinc-900/60 border border-zinc-800 rounded-full transition-colors cursor-pointer"
              >
                <Bell className={`w-5 h-5 text-amber-500/80 ${notificationsCount > 0 ? 'animate-pulse' : ''}`} />
                {notificationsCount > 0 && (
                  <span className="absolute top-0 right-0 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-purple-600 border border-zinc-950 text-[0.62rem] text-white items-center justify-center font-bold">
                      {notificationsCount}
                    </span>
                  </span>
                )}
              </button>

              {/* User Profiling tag match to screenshot "Aragorn / Elite Adventurer" */}
              <button
                onClick={() => handleNavClick('profile')}
                className="flex items-center gap-3 bg-zinc-900/40 border border-zinc-800/80 hover:border-amber-500/40 px-3 py-1.5 rounded-full transition-all group text-left cursor-pointer"
              >
                <div className="relative">
                  <UserAvatar
                    avatarUrl={user.avatar}
                    name={user.name}
                    className="w-8 h-8 border border-amber-500/30"
                  />
                </div>
                <div className="hidden xl:flex flex-col">
                  <span className="text-xs font-semibold text-amber-100/90 leading-tight group-hover:text-amber-300">
                    {user.name}
                  </span>
                  <span className="text-[0.62rem] font-medium tracking-wide text-amber-500 uppercase leading-none">
                    {user.role}
                  </span>
                </div>
              </button>

              <button
                onClick={onLogout}
                className="text-[0.7rem] uppercase tracking-widest font-serif font-semibold text-zinc-400 hover:text-red-400 border border-zinc-800/80 hover:border-red-900/50 bg-zinc-900/40 hover:bg-red-950/15 px-3 py-1.5 rounded-md transition-all cursor-pointer shadow-sm"
              >
                LOGOUT
              </button>
            </div>
          )}
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-3">
          {user && (
            <button
              onClick={onOpenNotifications}
              className="notification-toggle-button relative p-2 text-zinc-400 hover:text-amber-100 bg-zinc-900/60 border border-zinc-800 rounded-full cursor-pointer"
            >
              <Bell className={`w-5 h-5 text-amber-500/80 ${notificationsCount > 0 ? 'animate-pulse' : ''}`} />
              {notificationsCount > 0 && (
                <span className="absolute top-0 right-0 flex h-4.5 w-4.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4.5 w-4.5 bg-purple-600 text-[0.6rem] text-white items-center justify-center font-bold">
                    {notificationsCount}
                  </span>
                </span>
              )}
            </button>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-400 hover:text-amber-100 bg-zinc-900/50 border border-zinc-800/80 rounded-md cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-800/80 bg-zinc-950 p-4 flex flex-col gap-4 shadow-xl">
          {!user ? (
            <>
              <button
                onClick={() => {
                  handleNavClick('landing');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`py-2.5 px-3 text-left font-serif tracking-wider ${
                  activeSection === 'home' && currentView === 'landing' ? 'text-amber-300 bg-zinc-900/50 rounded' : 'text-zinc-400'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  document.getElementById('browse-chambers-anchor')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`py-2.5 px-3 text-left font-serif tracking-wider ${
                  activeSection === 'rooms' && currentView === 'landing' ? 'text-amber-300 bg-zinc-900/50 rounded' : 'text-zinc-400'
                }`}
              >
                Rooms
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`py-2.5 px-3 text-left font-serif tracking-wider ${
                  activeSection === 'about' && currentView === 'landing' ? 'text-amber-300 bg-zinc-900/50 rounded' : 'text-zinc-400'
                }`}
              >
                About Us
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`py-2.5 px-3 text-left font-serif tracking-wider ${
                  activeSection === 'contact' && currentView === 'landing' ? 'text-amber-300 bg-zinc-900/50 rounded' : 'text-zinc-400'
                }`}
              >
                Contact
              </button>
              <button
                onClick={() => handleNavClick('login')}
                className="w-full mt-2 py-3 bg-gradient-to-r from-purple-950 to-indigo-950 hover:from-purple-900 hover:to-indigo-900 border border-amber-500/20 text-amber-100 font-serif tracking-widest uppercase rounded text-center"
              >
                Login to Account
              </button>
            </>
          ) : isAdmin ? (
            <>
              <div className="flex items-center gap-3 pb-3 border-b border-zinc-800/80 text-left">
                <UserAvatar
                  avatarUrl={user.avatar}
                  name={user.name}
                  className="w-10 h-10 border border-amber-500/30"
                />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-amber-100">
                    {user.name}
                  </span>
                  <span className="text-[0.65rem] tracking-wide text-amber-500 font-serif uppercase">
                    {user.role}
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleNavClick('admin-dashboard');
                }}
                className={`py-2.5 px-3 text-left font-serif tracking-wider ${
                  currentView === 'admin-dashboard' ? 'text-amber-300 bg-zinc-900/50 rounded' : 'text-zinc-400'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleNavClick('admin-chambers');
                }}
                className={`py-2.5 px-3 text-left font-serif tracking-wider ${
                  currentView === 'admin-chambers' ? 'text-amber-300 bg-zinc-900/50 rounded' : 'text-zinc-400'
                }`}
              >
                Manage Chambers
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleNavClick('admin-reservations');
                }}
                className={`py-2.5 px-3 text-left font-serif tracking-wider ${
                  currentView === 'admin-reservations' ? 'text-amber-300 bg-zinc-900/50 rounded' : 'text-zinc-400'
                }`}
              >
                Manage Reservations
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onLogout();
                }}
                className="w-full mt-2 py-3 bg-zinc-900 text-red-400 border border-zinc-800 text-center uppercase tracking-widest rounded-lg text-xs font-serif font-semibold hover:bg-red-950/20 hover:border-red-900/50 transition-all cursor-pointer"
              >
                LOGOUT
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3 pb-3 border-b border-zinc-800/80">
                <UserAvatar
                  avatarUrl={user.avatar}
                  name={user.name}
                  className="w-10 h-10 border border-amber-500/30"
                />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-amber-100">
                    {user.name}
                  </span>
                  <span className="text-[0.65rem] tracking-wide text-amber-500 font-serif uppercase">
                    {user.role}
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleNavClick('dashboard')}
                className={`py-2.5 px-3 text-left font-serif tracking-wider ${
                  activeSection === 'dashboard' ? 'text-amber-300 bg-zinc-900/50 rounded' : 'text-zinc-400'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => handleNavClick('my-bookings')}
                className={`py-2.5 px-3 text-left font-serif tracking-wider ${
                  activeSection === 'bookings' ? 'text-amber-300 bg-zinc-900/50 rounded' : 'text-zinc-400'
                }`}
              >
                My Bookings
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setView('dashboard');
                  setTimeout(() => {
                    document.getElementById('all-chambers-section')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className={`py-2.5 px-3 text-left font-serif tracking-wider ${
                  activeSection === 'chambers' ? 'text-amber-300 bg-zinc-900/50 rounded' : 'text-zinc-400'
                }`}
              >
                Chambers
              </button>
              <button
                onClick={() => handleNavClick('profile')}
                className={`py-2.5 px-3 text-left font-serif tracking-wider ${
                  activeSection === 'profile' ? 'text-amber-300 bg-zinc-900/50 rounded' : 'text-zinc-400'
                }`}
              >
                My Profile
              </button>
              <button
                onClick={onLogout}
                className="w-full mt-2 py-3 bg-zinc-900 text-red-400 border border-zinc-800 text-center uppercase tracking-widest rounded-lg text-xs font-serif font-semibold hover:bg-red-950/20 hover:border-red-900/50 transition-all cursor-pointer"
              >
                LOGOUT
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
}
