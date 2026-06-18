/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Bed, CalendarDays, Users, Coins, ArrowRight, ShieldCheck, Clock, Ban, CheckCircle2 } from 'lucide-react';
import { AppView, Booking, Room, User } from '../types';
import UserAvatar from './UserAvatar';

interface AdminDashboardViewProps {
  rooms: Room[];
  bookings: Booking[];
  setView: (view: AppView) => void;
}

export default function AdminDashboardView({ rooms, bookings, setView }: AdminDashboardViewProps) {
  // Compute Stats
  // 1. Total Chambers (excluding rooms under maintenance)
  const totalChambers = rooms.filter(room => room.available).length;
  
  // 2. Total Reservations (all time bookings)
  const totalReservations = bookings.length;
  
  // 3. Active Guests (Sum of guests in 'Confirmed' bookings)
  const activeGuests = bookings
    .filter(b => b.status === 'Confirmed')
    .reduce((sum, b) => sum + b.guests, 0);
  
  // 4. Revenue (Sum of totalCost for Confirmed or Completed bookings)
  const totalRevenue = bookings
    .filter(b => b.status === 'Confirmed' || b.status === 'Completed')
    .reduce((sum, b) => sum + b.totalCost, 0);

  // Get recent 5 bookings
  const recentBookings = React.useMemo(() => {
    return [...bookings]
      .sort((a, b) => {
        // Sort by bookingId or timestamp if parsed, otherwise fallback
        return b.bookingId.localeCompare(a.bookingId);
      })
      .slice(0, 5);
  }, [bookings]);

  // Format currency
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="flex-1 py-8 px-4 sm:px-6 md:px-8 bg-[#030304] text-zinc-150 overflow-y-auto h-full text-left font-sans">
      
      {/* Header metadata segment */}
      <div className="space-y-1.5 mb-8">
        <h2 className="font-serif font-bold text-3xl text-amber-100 tracking-wide">
          Admin Dashboard
        </h2>
        <p className="text-xs text-zinc-400">
          Overview of your inn's operations.
        </p>
      </div>

      {/* Grid of 4 STAT Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        
        {/* Total Chambers */}
        <div className="bg-[#0c0c0e]/90 border border-zinc-900 rounded-2xl p-6 hover:border-amber-500/10 transition-all shadow-xl flex items-center gap-5">
          <div className="w-12 h-12 bg-indigo-950/40 border border-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-450">
            <Bed className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <span className="text-[0.68rem] font-bold tracking-wider text-zinc-500 uppercase font-mono block">
              Total Chambers
            </span>
            <span className="text-3xl font-serif text-zinc-100 font-bold block">
              {totalChambers}
            </span>
            <span className="text-[0.62rem] text-zinc-400 block font-sans">
              All active rooms
            </span>
          </div>
        </div>

        {/* Total Reservations */}
        <div className="bg-[#0c0c0e]/90 border border-zinc-900 rounded-2xl p-6 hover:border-amber-500/10 transition-all shadow-xl flex items-center gap-5">
          <div className="w-12 h-12 bg-emerald-950/40 border border-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400">
            <CalendarDays className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <span className="text-[0.68rem] font-bold tracking-wider text-zinc-500 uppercase font-mono block">
              Total Reservations
            </span>
            <span className="text-3xl font-serif text-zinc-100 font-bold block">
              {totalReservations}
            </span>
            <span className="text-[0.62rem] text-zinc-400 block font-sans">
              All time bookings
            </span>
          </div>
        </div>

        {/* Active Guests */}
        <div className="bg-[#0c0c0e]/90 border border-zinc-900 rounded-2xl p-6 hover:border-amber-500/10 transition-all shadow-xl flex items-center gap-5">
          <div className="w-12 h-12 bg-sky-950/40 border border-sky-500/10 rounded-xl flex items-center justify-center text-sky-400">
            <Users className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <span className="text-[0.68rem] font-bold tracking-wider text-zinc-500 uppercase font-mono block">
              Active Guests
            </span>
            <span className="text-3xl font-serif text-zinc-100 font-bold block">
              {activeGuests}
            </span>
            <span className="text-[0.62rem] text-zinc-400 block font-sans">
              Currently staying
            </span>
          </div>
        </div>

        {/* Revenue */}
        <div className="bg-[#0c0c0e]/90 border border-zinc-900 rounded-2xl p-6 hover:border-amber-500/10 transition-all shadow-xl flex items-center gap-5">
          <div className="w-12 h-12 bg-amber-950/40 border border-amber-500/15 rounded-xl flex items-center justify-center text-amber-500">
            <Coins className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <span className="text-[0.68rem] font-bold tracking-wider text-zinc-500 uppercase font-mono block">
              Revenue
            </span>
            <span className="text-3xl font-serif text-amber-200 font-bold block">
              {formatCurrency(totalRevenue)}
            </span>
            <span className="text-[0.62rem] text-zinc-400 block font-sans">
              Total revenue earned
            </span>
          </div>
        </div>

      </div>

      {/* Recent Reservations Table Section */}
      <div className="bg-[#0b0b0e] border border-zinc-900 rounded-2xl overflow-hidden shadow-2xl mb-8">
        <div className="flex items-center justify-between p-6 border-b border-zinc-900">
          <div className="flex items-center gap-3">
            <span className="text-amber-500">⬥</span>
            <h3 className="font-serif text-lg tracking-wider text-amber-100 font-semibold">
              Recent Reservations
            </h3>
          </div>
          <button
            onClick={() => setView('admin-reservations')}
            className="flex items-center gap-1.5 text-xs font-serif font-semibold text-purple-400 hover:text-purple-300 transition-colors cursor-pointer group"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <div className="overflow-x-auto">
          {recentBookings.length === 0 ? (
            <div className="py-12 text-center text-zinc-500 text-xs font-mono">
              🛡️ No reservation logs filed in the ledger yet.
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-900/60 text-zinc-400 font-mono text-[0.68rem] uppercase tracking-wider bg-zinc-950/20">
                  <th className="py-4.5 px-6 font-semibold">Booking ID</th>
                  <th className="py-4.5 px-6 font-semibold">Guest</th>
                  <th className="py-4.5 px-6 font-semibold">Chamber</th>
                  <th className="py-4.5 px-6 font-semibold">Check-In</th>
                  <th className="py-4.5 px-6 font-semibold">Check-Out</th>
                  <th className="py-4.5 px-6 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900/40 text-xs font-sans">
                {recentBookings.map((booking) => {
                  return (
                    <tr key={booking.id} className="hover:bg-zinc-900/10 transition-colors">
                      <td className="py-4 px-6 text-amber-200 font-mono font-medium">
                        {booking.bookingId}
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <UserAvatar
                            avatarUrl={booking.userEmail === 'strider@rangers.org' ? 'aragorn-avatar-main' : ''}
                            name={booking.userEmail?.split('@')[0] || 'Traveler'}
                            className="w-7 h-7 border border-amber-500/10 text-[0.6rem]"
                          />
                          <div className="flex flex-col text-left">
                            <span className="font-semibold text-zinc-200 leading-tight">
                              {booking.userEmail === 'strider@rangers.org' ? 'Aragorn' : (booking.userEmail?.split('@')[0] || 'Traveler')}
                            </span>
                            <span className="text-[0.6rem] text-zinc-500 font-serif lowercase">
                              {booking.userEmail || 'strider@rangers.org'}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-zinc-300 font-medium">
                        {booking.roomTitle}
                      </td>
                      <td className="py-4 px-6 text-zinc-400 font-mono">
                        {booking.checkIn}
                      </td>
                      <td className="py-4 px-6 text-zinc-400 font-mono">
                        {booking.checkOut}
                      </td>
                      <td className="py-4 px-6">
                        {booking.status === 'Confirmed' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[0.62rem] font-bold tracking-wider uppercase bg-emerald-950/20 text-emerald-400 border border-emerald-500/10 shadow-[0_0_8px_rgba(16,185,129,0.05)]">
                            <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse"></span>
                            Confirmed
                          </span>
                        )}
                        {booking.status === 'Pending' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[0.62rem] font-bold tracking-wider uppercase bg-amber-950/20 text-amber-500 border border-amber-500/10">
                            <span className="w-1 h-1 rounded-full bg-amber-500"></span>
                            Pending
                          </span>
                        )}
                        {booking.status === 'Cancelled' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[0.62rem] font-bold tracking-wider uppercase bg-red-950/10 text-red-400 border border-red-500/10">
                            <span className="w-1 h-1 rounded-full bg-red-400"></span>
                            Cancelled
                          </span>
                        )}
                        {booking.status === 'Rejected' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[0.62rem] font-bold tracking-wider uppercase bg-red-950/20 text-red-500 border border-red-500/10">
                            <span className="w-1 h-1 rounded-full bg-red-500"></span>
                            Rejected
                          </span>
                        )}
                        {booking.status === 'Completed' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[0.62rem] font-bold tracking-wider uppercase bg-purple-950/20 text-purple-400 border border-purple-500/10">
                            <span className="w-1 h-1 rounded-full bg-purple-400"></span>
                            Completed
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Quick Actions segment */}
      <div className="space-y-4">
        <h3 className="font-serif text-lg tracking-wider text-amber-100/90 font-semibold flex items-center gap-2">
          <span>⚡</span> Quick Actions
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          {/* Action Card: Manage Chambers */}
          <button
            onClick={() => setView('admin-chambers')}
            className="flex items-center justify-between p-6 bg-[#0c0c0e]/80 border border-zinc-900 rounded-2xl hover:border-amber-500/35 shadow-lg group text-left cursor-pointer transition-all hover:scale-[1.01]"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 bg-purple-950/30 border border-purple-500/10 rounded-xl flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                <Bed className="w-6 h-6" />
              </div>
              <div className="space-y-1 max-w-sm">
                <span className="text-sm font-serif font-semibold text-zinc-100 block group-hover:text-amber-200 transition-colors">
                  Manage Chambers
                </span>
                <p className="text-[0.72rem] text-zinc-500 leading-relaxed font-sans">
                  Add, edit, or remove chambers and manage room information.
                </p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
          </button>

          {/* Action Card: Manage Reservations */}
          <button
            onClick={() => setView('admin-reservations')}
            className="flex items-center justify-between p-6 bg-[#0c0c0e]/80 border border-zinc-900 rounded-2xl hover:border-amber-500/35 shadow-lg group text-left cursor-pointer transition-all hover:scale-[1.01]"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 bg-purple-950/30 border border-purple-500/10 rounded-xl flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                <CalendarDays className="w-6 h-6" />
              </div>
              <div className="space-y-1 max-w-sm">
                <span className="text-sm font-serif font-semibold text-zinc-100 block group-hover:text-amber-200 transition-colors">
                  Manage Reservations
                </span>
                <p className="text-[0.72rem] text-zinc-500 leading-relaxed font-sans">
                  View, approve, or reject booking requests.
                </p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
          </button>

        </div>
      </div>

    </div>
  );
}
