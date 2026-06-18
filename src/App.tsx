/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { INITIAL_ROOMS, INITIAL_USER, INITIAL_BOOKINGS } from './data';
import { Room, Booking, User, AppView } from './types';
import { generateBookingCode } from './utils';

import Header from './components/Header';
import Sidebar from './components/Sidebar';
import LandingView from './components/LandingView';
import LoginView from './components/LoginView';
import RegisterView from './components/RegisterView';
import DashboardView from './components/DashboardView';
import ChamberDetailsView from './components/ChamberDetailsView';
import MyBookingsView from './components/MyBookingsView';
import ProfileView from './components/ProfileView';
import AdminDashboardView from './components/AdminDashboardView';
import AdminChambersView from './components/AdminChambersView';
import AdminReservationsView from './components/AdminReservationsView';

// Notification shape
interface AppAlert {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export default function App() {
  const [currentView, setOriginalView] = React.useState<AppView>('landing');
  const [shouldScrollToChambers, setShouldScrollToChambers] = React.useState(false);

  const setView = (view: AppView, scrollToChambers = false) => {
    setOriginalView(view);
    if (scrollToChambers) {
      setShouldScrollToChambers(true);
    }
  };

  const [user, setUser] = React.useState<User | null>(null);
  const [registeredUsers, setRegisteredUsers] = React.useState<User[]>([]);
  const [theme, setTheme] = React.useState<'dark' | 'light'>('dark');
  
  // Sync HTML root elements to active theme scroll class
  React.useEffect(() => {
    try {
      const root = document.documentElement;
      const effectiveTheme = (currentView === 'landing' || currentView === 'login' || currentView === 'register') ? 'dark' : theme;
      if (effectiveTheme === 'light') {
        root.classList.add('light');
        root.classList.remove('dark');
        root.style.colorScheme = 'light';
      } else {
        root.classList.add('dark');
        root.classList.remove('light');
        root.style.colorScheme = 'dark';
      }
      localStorage.setItem('gh_theme', theme);
    } catch (e) {
      console.warn("Could not sync theme state", e);
    }
  }, [theme, currentView]);
  
  // Persistent or reactive states
  const [rooms, setRooms] = React.useState<Room[]>(INITIAL_ROOMS);
  const [selectedRoomId, setSelectedRoomId] = React.useState<string>('golden-griffin');
  const [bookings, setBookings] = React.useState<Booking[]>(INITIAL_BOOKINGS);
  
  // Filter bookings to only show current user's bookings
  const userBookings = React.useMemo(() => {
    if (!user) return [];
    return bookings.filter(b => b.userEmail === user.email || (!b.userEmail && user.email === 'strider@rangers.org'));
  }, [bookings, user]);
  
  // Notification States
  const [isNotificationsOpen, setIsNotificationsOpen] = React.useState(false);
  const notificationRef = React.useRef<HTMLDivElement>(null);

  // Handle click outside notification panel
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        const target = event.target as HTMLElement;
        if (!target.closest('.notification-toggle-button')) {
          setIsNotificationsOpen(false);
        }
      }
    }
    if (isNotificationsOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isNotificationsOpen]);

  const [notifications, setNotifications] = React.useState<AppAlert[]>([
    {
      id: 'n-1',
      title: '✦ Royal Decree Voucher',
      message: 'Show this letter to the barkeeper to get 1 free elderberry cider mug!',
      time: 'Just now',
      read: false
    },
    {
      id: 'n-2',
      title: '🛡️ Sentry Safety Clearance',
      message: 'Spell safety shields certified green for the Golden Griffin Suite.',
      time: '2 hours ago',
      read: false
    }
  ]);

  // Close notifications on view transition
  React.useEffect(() => {
    setIsNotificationsOpen(false);
  }, [currentView]);

  // Read state from localStorage on first boot to allow persistence across hot module updates or turn reloads
  React.useEffect(() => {
    try {
      const persistedUser = localStorage.getItem('gh_user');
      const persistedBookings = localStorage.getItem('gh_bookings');
      const persistedNotifications = localStorage.getItem('gh_notifications');
      const persistedRegistered = localStorage.getItem('gh_registered_users');
      const persistedTheme = localStorage.getItem('gh_theme');
      const persistedRooms = localStorage.getItem('gh_rooms_per_turn');
      
      if (persistedRooms) {
        setRooms(JSON.parse(persistedRooms));
      }
      if (persistedUser) {
        const parsedUser = JSON.parse(persistedUser);
        setUser(parsedUser);
        if (parsedUser.role === 'Administrator' || parsedUser.email === 'admin') {
          setView('admin-dashboard');
        } else {
          setView('dashboard');
        }
      }
      if (persistedBookings) {
        setBookings(JSON.parse(persistedBookings));
      }
      if (persistedNotifications) {
        setNotifications(JSON.parse(persistedNotifications));
      }
      if (persistedRegistered) {
        setRegisteredUsers(JSON.parse(persistedRegistered));
      }
      if (persistedTheme === 'light' || persistedTheme === 'dark') {
        setTheme(persistedTheme);
      }
    } catch (e) {
      console.warn("Could not load local storage states", e);
    }
  }, []);

  // Sync notifications to localStorage
  React.useEffect(() => {
    try {
      localStorage.setItem('gh_notifications', JSON.stringify(notifications));
    } catch (e) {
      console.warn("Could not write notifications to local storage", e);
    }
  }, [notifications]);

  const saveToStorage = (updatedUser: User | null, updatedBookings: Booking[]) => {
    try {
      if (updatedUser) {
        localStorage.setItem('gh_user', JSON.stringify(updatedUser));
      } else {
        localStorage.removeItem('gh_user');
      }
      localStorage.setItem('gh_bookings', JSON.stringify(updatedBookings));
    } catch (e) {
      console.warn("Could not write local storage states", e);
    }
  };

  // Actions
  const handleLoginSuccess = (email: string) => {
    if (email.toLowerCase() === 'admin') {
      const adminUser: User = {
        name: 'Admin User',
        email: 'admin',
        avatar: '', // blank/initial fallback
        role: 'Administrator',
        favoriteRooms: []
      };
      setUser(adminUser);
      saveToStorage(adminUser, bookings);
      setView('admin-dashboard');

      addNotification(
        '👑 Grand Lodge Ledger Connected',
        'Blessings, honored Innkeeper! The registry ledger and room roster is at your command.'
      );
      return;
    }

    const matchedUser = registeredUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    const loggedUser: User = matchedUser || {
      ...INITIAL_USER,
      email: email,
      name: email === 'strider@rangers.org' ? 'Aragorn' : email.split('@')[0]
    };
    setUser(loggedUser);
    saveToStorage(loggedUser, bookings);
    setView('dashboard');
    
    // Add toast notice
    addNotification(
      '✨ Lodging profile verified',
      `Welcome back, ${loggedUser.name}! Safe lodgings and warm embers await.`
    );
  };

  const handleRegisterSuccess = (name: string, email: string, password?: string) => {
    const newUser: User = {
      name,
      email,
      avatar: 'aragorn-avatar-main', // Default avatar
      role: 'Novice Explorer',
      favoriteRooms: [],
      password
    };
    
    const updatedRegistered = [...registeredUsers, newUser];
    setRegisteredUsers(updatedRegistered);
    try {
      localStorage.setItem('gh_registered_users', JSON.stringify(updatedRegistered));
    } catch (e) {
      console.warn("Could not write registered users to local storage", e);
    }

    setUser(newUser);
    saveToStorage(newUser, bookings);
    setView('dashboard');

    addNotification(
      '🌟 Welcome to the Guild',
      `Greetings, ${name}! Your traveler ledger is registered. Secure any luxury suite to start your journey.`
    );
  };

  const handleLogout = () => {
    setUser(null);
    saveToStorage(null, bookings);
    setView('landing');
    addNotification(
      '🚪 Ledger Logged Out',
      'You have packs secured and successfully logged out of the Green Dragon Inn ledger.'
    );
  };

  const handleSelectRoom = (roomId: string) => {
    setSelectedRoomId(roomId);
    setView('chamber-details');
    // Scroll components up to primary positions
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleFavorite = (roomId: string) => {
    if (!user) {
      setView('login');
      return;
    }

    const isFav = user.favoriteRooms.includes(roomId);
    const updatedFavs = isFav
      ? user.favoriteRooms.filter(id => id !== roomId)
      : [...user.favoriteRooms, roomId];

    const updatedUser = {
      ...user,
      favoriteRooms: updatedFavs
    };
    
    setUser(updatedUser);
    saveToStorage(updatedUser, bookings);

    addNotification(
      isFav ? '🖤 Favorite Cleared' : '❤️ Chamber Bookmarked',
      isFav 
        ? 'Chamber has been removed from your local bookkeeping roster.'
        : 'Chamber has been bookmarked! You can check it under your record listing tab.'
    );
  };

  const handleCancelBooking = (bookingId: string) => {
    const updatedBookings = bookings.map(b => {
      if (b.id === bookingId) {
        return {
          ...b,
          status: 'Cancelled' as const
        };
      }
      return b;
    });

    setBookings(updatedBookings);
    saveToStorage(user, updatedBookings);

    const match = bookings.find(b => b.id === bookingId);
    addNotification(
      '🛡️ Booking Revoked',
      `Your booking for ${match?.roomTitle || 'chamber'} is cancelled successfully of the tavern log.`
    );
  };

  const handleApproveBooking = (id: string) => {
    const updated = bookings.map(b => b.id === id ? { ...b, status: 'Confirmed' as const } : b);
    setBookings(updated);
    saveToStorage(user, updated);
    
    const target = bookings.find(b => b.id === id);
    addNotification(
      '👑 Booking Approved!',
      `The hold on ${target?.roomTitle || 'chamber'} was successfully approved from the admin log.`
    );
  };

  const handleRejectBooking = (id: string) => {
    const updated = bookings.map(b => b.id === id ? { ...b, status: 'Rejected' as const } : b);
    setBookings(updated);
    saveToStorage(user, updated);

    const target = bookings.find(b => b.id === id);
    addNotification(
      '❌ Booking Refused',
      `The hold request for ${target?.roomTitle || 'chamber'} has been declined/rejected.`
    );
  };

  const handleBookRoom = (roomId: string, checkIn: string, checkOut: string, guests: number, totalCost: number, guestName?: string) => {
    if (!user) {
      setView('login');
      return;
    }

    const room = rooms.find(r => r.id === roomId);
    if (!room) return;

    // Create a new booking
    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      bookingId: generateBookingCode(),
      roomId,
      roomTitle: room.title,
      roomImage: room.id === 'golden-griffin' ? 'golden-griffin-main' : 'moonlight-haven-main',
      checkIn,
      checkOut,
      guests,
      totalCost,
      status: 'Pending',
      bookedOn: new Date().toISOString().split('T')[0],
      userEmail: user.email, // Associate booking with logged-in user
      guestName
    };

    const updatedBookings = [newBooking, ...bookings];
    setBookings(updatedBookings);
    saveToStorage(user, updatedBookings);

    addNotification(
      '⏳ Booking Pending Approval',
      `Your reservation for ${room.title} is submitted! Awaiting administrator approval.`
    );

    // Route directly to my-bookings view to present the confirmed cards!
    setView('my-bookings');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addNotification = (title: string, message: string) => {
    const alert: AppAlert = {
      id: `n-${Date.now()}`,
      title,
      message,
      time: 'Just now',
      read: false
    };
    setNotifications(prev => [alert, ...prev]);
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    setIsNotificationsOpen(false);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  // Find active room data object safety
  const currentSelectedRoom = rooms.find(r => r.id === selectedRoomId) || rooms[0];

  return (
    <div className="min-h-screen bg-[#030304] text-zinc-150 flex flex-col font-sans select-none relative">
      
      {/* Top Banner Navigation */}
      <Header
        currentView={currentView}
        setView={setView}
        user={user}
        onLogout={handleLogout}
        onOpenNotifications={() => setIsNotificationsOpen(!isNotificationsOpen)}
        notificationsCount={notifications.filter(n => !n.read).length}
      />

      {/* Popover Dynamic Alerts Tray */}
      {isNotificationsOpen && (
        <div ref={notificationRef} className="fixed right-4 sm:right-11 top-22 z-55 w-[calc(100vw-2rem)] sm:w-96 bg-zinc-950 border border-amber-500/10 rounded-2xl p-5 shadow-2xl text-left space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
            <h4 className="font-serif text-sm text-amber-200 tracking-wider font-semibold">
              Raven Dispatch Board
            </h4>
            {notifications.length > 0 && (
              <button
                onClick={clearAllNotifications}
                className="text-[0.62rem] text-zinc-500 hover:text-amber-300 font-mono cursor-pointer"
              >
                Clear dispatch board
              </button>
            )}
          </div>

          <div className="space-y-3.5 max-h-80 overflow-y-auto">
            {notifications.length > 0 ? (
              notifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => markNotificationRead(n.id)}
                  className={`p-3 rounded-lg border text-left cursor-pointer transition-all ${
                    n.read
                      ? 'bg-zinc-950 border-zinc-900 text-zinc-500'
                      : 'bg-amber-500/[0.015] border-amber-500/10 text-zinc-300 hover:border-amber-500/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h5 className="text-[0.72rem] font-semibold text-amber-100 font-sans tracking-wide">
                      {n.title}
                    </h5>
                    <span className="text-[0.58rem] text-zinc-650 font-mono">{n.time}</span>
                  </div>
                  <p className="text-[0.68rem] text-zinc-400 font-light leading-relaxed mt-1">
                    {n.message}
                  </p>
                </div>
              ))
            ) : (
              <div className="text-center py-6 text-zinc-600 text-xs font-light">
                No active raven dispatches. Sentry lines are quiet.
              </div>
            )}
          </div>

          <div className="h-[1px] bg-zinc-900"></div>
          <button
            onClick={() => setIsNotificationsOpen(false)}
            className="w-full py-2 bg-zinc-900 text-zinc-400 text-center uppercase tracking-wider text-[0.65rem] font-semibold border border-zinc-800 rounded hover:text-zinc-200 cursor-pointer"
          >
            Close Board
          </button>
        </div>
      )}

      {/* Main Coordinate body content */}
      <div className="flex-1 flex flex-row">
        
        {/* Render Sidebar ONLY if user logging verified AND view is NOT landing page */}
        {user && currentView !== 'landing' && currentView !== 'login' && currentView !== 'register' && (
          <Sidebar
            currentView={currentView}
            setView={setView}
            user={user}
            onLogout={handleLogout}
          />
        )}

        {/* View switching panel wrapper */}
        <main className="flex-1 min-w-0 flex flex-col relative bg-[#030304]">
          {currentView === 'landing' && (
            <LandingView
              rooms={rooms}
              setView={setView}
              onSelectRoom={handleSelectRoom}
              userLoggedIn={!!user}
            />
          )}

          {currentView === 'login' && (
            <LoginView
              setView={setView}
              onLoginSuccess={handleLoginSuccess}
              registeredUsers={registeredUsers}
            />
          )}

          {currentView === 'register' && (
            <RegisterView
              setView={setView}
              onRegisterSuccess={handleRegisterSuccess}
            />
          )}

          {user && currentView === 'dashboard' && (
            <DashboardView
              rooms={rooms}
              bookings={userBookings}
              user={user}
              onSelectRoom={handleSelectRoom}
              onToggleFavorite={handleToggleFavorite}
              onSelectBooking={(bId) => {
                const match = bookings.find(b => b.id === bId);
                if (match) {
                  setSelectedRoomId(match.roomId);
                  setView('chamber-details');
                }
              }}
              setView={setView}
              scrollToChambers={shouldScrollToChambers}
              onScrollToChambersDone={() => setShouldScrollToChambers(false)}
            />
          )}

          {currentView === 'chamber-details' && (
            <ChamberDetailsView
              room={currentSelectedRoom}
              user={user}
              onGoBack={() => setView(user ? 'dashboard' : 'landing', user ? true : false)}
              onBookRoom={handleBookRoom}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {user && currentView === 'my-bookings' && (
            <MyBookingsView
              bookings={userBookings}
              onCancelBooking={handleCancelBooking}
              onSelectRoom={handleSelectRoom}
              setView={setView}
            />
          )}

          {user && currentView === 'profile' && (
            <ProfileView
              user={user}
              rooms={rooms}
              theme={theme}
              onToggleTheme={(t) => setTheme(t)}
              onUpdateUser={(updated) => {
                setUser(updated);
                saveToStorage(updated, bookings);
              }}
              onSelectRoom={handleSelectRoom}
            />
          )}

          {user && currentView === 'admin-dashboard' && (
            <AdminDashboardView
              rooms={rooms}
              bookings={bookings}
              setView={setView}
            />
          )}

          {user && currentView === 'admin-chambers' && (
            <AdminChambersView
              rooms={rooms}
              setRooms={setRooms}
              setView={setView}
              setSelectedRoomId={setSelectedRoomId}
            />
          )}

          {user && currentView === 'admin-reservations' && (
            <AdminReservationsView
              bookings={bookings}
              onApproveBooking={handleApproveBooking}
              onRejectBooking={handleRejectBooking}
              setView={setView}
              setSelectedRoomId={setSelectedRoomId}
            />
          )}
        </main>

      </div>

    </div>
  );
}
