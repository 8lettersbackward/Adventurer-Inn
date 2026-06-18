/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Check, X, Eye, CalendarDays, CheckCircle2, Clock, XCircle, Search, SlidersHorizontal } from 'lucide-react';
import { AppView, Booking } from '../types';
import UserAvatar from './UserAvatar';

interface AdminReservationsViewProps {
  bookings: Booking[];
  onApproveBooking: (id: string) => void;
  onRejectBooking: (id: string) => void;
  setView: (view: AppView) => void;
  setSelectedRoomId: (id: string) => void;
}

export default function AdminReservationsView({ bookings, onApproveBooking, onRejectBooking, setView, setSelectedRoomId }: AdminReservationsViewProps) {
  const [search, setSearch] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState('All');

  // Compute Reservation stats
  const totalCount = bookings.length;
  const confirmedCount = bookings.filter(b => b.status === 'Confirmed' || b.status === 'Completed').length;
  const pendingCount = bookings.filter(b => b.status === 'Pending').length;
  const rejectedCount = bookings.filter(b => b.status === 'Rejected' || b.status === 'Cancelled').length;

  // Filter Bookings row listing
  const filteredBookings = React.useMemo(() => {
    return bookings.filter(b => {
      const guestDisplayName = b.guestName || (b.userEmail === 'strider@rangers.org' ? 'Aragorn' : (b.userEmail?.split('@')[0] || ''));
      const matchesSearch = b.bookingId.toLowerCase().includes(search.toLowerCase()) ||
                            b.roomTitle.toLowerCase().includes(search.toLowerCase()) ||
                            (b.userEmail && b.userEmail.toLowerCase().includes(search.toLowerCase())) ||
                            guestDisplayName.toLowerCase().includes(search.toLowerCase());
      
      const matchesStatus = statusFilter === 'All' || b.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [bookings, search, statusFilter]);

  const handleApprove = (id: string) => {
    onApproveBooking(id);
  };

  const handleReject = (id: string) => {
    onRejectBooking(id);
  };

  const handleViewRoomDetail = (roomId: string) => {
    setSelectedRoomId(roomId);
    setView('chamber-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="flex-1 py-8 px-4 sm:px-6 md:px-8 bg-[#030304] text-zinc-150 overflow-y-auto h-full text-left font-sans">
      
      {/* Header and top-right controls */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">
        <div className="space-y-1">
          <h2 className="font-serif font-bold text-3xl text-amber-100 tracking-wide">
            Manage Reservations
          </h2>
          <p className="text-xs text-zinc-400">
            View, approve, or reject booking requests.
          </p>
        </div>
        
        {/* Reservation Search bar and drop trigger inline */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {/* Lookup query inputs */}
          <div className="relative w-full sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-650">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search reservations..."
              className="w-full bg-[#060607] border border-zinc-900 focus:border-amber-500/25 rounded-lg pl-9.5 pr-4 py-2.5 text-xs text-amber-100 placeholder-zinc-600 focus:outline-none transition-colors"
            />
          </div>

          {/* Status Dropdowns */}
          <div className="w-full sm:w-44">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-[#060607] border border-zinc-900 focus:border-amber-500/25 rounded-lg px-3 py-2.5 text-xs text-amber-100 focus:outline-none cursor-pointer"
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Rejected">Rejected</option>
              <option value="Cancelled">Cancelled</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid of Reservation Counter Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        
        {/* Total Reservations count */}
        <div className="bg-[#0b0b0d] border border-zinc-900 rounded-xl p-4 flex flex-col justify-between">
          <span className="text-[0.62rem] font-bold tracking-wider text-zinc-550 uppercase font-mono">
            Total Reservations
          </span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-serif text-zinc-200 font-bold">{totalCount}</span>
            <span className="text-[0.62rem] text-zinc-400">All bookings</span>
          </div>
        </div>

        {/* Confirmed count badge */}
        <div className="bg-[#0b0b0d] border border-zinc-900 rounded-xl p-4 flex flex-col justify-between">
          <span className="text-[0.62rem] font-bold tracking-wider text-zinc-550 uppercase font-mono">
            Confirmed
          </span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-serif text-emerald-400 font-bold">{confirmedCount}</span>
            <span className="text-[0.62rem] text-zinc-500">Approved bookings</span>
          </div>
        </div>

        {/* Pending booking count status */}
        <div className="bg-[#0b0b0d] border border-zinc-900 rounded-xl p-4 flex flex-col justify-between">
          <span className="text-[0.62rem] font-bold tracking-wider text-zinc-550 uppercase font-mono">
            Pending
          </span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-serif text-amber-500 font-bold">{pendingCount}</span>
            <span className="text-[0.62rem] text-zinc-500">Awaiting approval</span>
          </div>
        </div>

        {/* Rejected counts */}
        <div className="bg-[#0b0b0d] border border-zinc-900 rounded-xl p-4 flex flex-col justify-between">
          <span className="text-[0.62rem] font-bold tracking-wider text-zinc-550 uppercase font-mono">
            Rejected
          </span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-serif text-red-500 font-bold">{rejectedCount}</span>
            <span className="text-[0.62rem] text-zinc-500">Declined bookings</span>
          </div>
        </div>

      </div>

      {/* Main reservations interactive list */}
      <div className="bg-[#0b0b0e] border border-zinc-900 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          {filteredBookings.length === 0 ? (
            <div className="py-24 text-center text-zinc-500 text-xs font-mono space-y-2">
              <p>🛡️ No reservation records found matching active query criteria.</p>
              <button onClick={() => { setSearch(''); setStatusFilter('All'); }} className="text-purple-400 font-bold hover:underline">
                Reset filters
              </button>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-900/60 text-zinc-400 font-mono text-[0.68rem] uppercase tracking-wider bg-zinc-950/30">
                  <th className="py-4.5 px-6 font-semibold">Booking ID</th>
                  <th className="py-4.5 px-6 font-semibold">Guest</th>
                  <th className="py-4.5 px-6 font-semibold">Chamber</th>
                  <th className="py-4.5 px-6 font-semibold">Check-In</th>
                  <th className="py-4.5 px-6 font-semibold">Check-Out</th>
                  <th className="py-4.5 px-6 font-semibold">Guests</th>
                  <th className="py-4.5 px-6 font-semibold">Total Price</th>
                  <th className="py-4.5 px-6 font-semibold">Status</th>
                  <th className="py-4.5 px-6 font-semibold text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900/40 text-xs font-sans">
                {filteredBookings.map((booking) => {
                  const guestName = booking.guestName || (booking.userEmail === 'strider@rangers.org' ? 'Aragorn' : (booking.userEmail?.split('@')[0] || 'Traveler'));
                  
                  return (
                    <tr key={booking.id} className="hover:bg-zinc-900/10 transition-colors">
                      <td className="py-4.5 px-6 text-amber-200 font-mono font-medium">
                        {booking.bookingId}
                      </td>
                      <td className="py-4.5 px-6">
                        <div className="flex items-center gap-3">
                          <UserAvatar
                            avatarUrl={booking.userEmail === 'strider@rangers.org' ? 'aragorn-avatar-main' : ''}
                            name={guestName}
                            className="w-8 h-8 border border-amber-500/10 text-[0.65rem] font-bold"
                          />
                          <div className="flex flex-col text-left">
                            <span className="font-semibold text-zinc-200 capitalize leading-tight">
                              {guestName}
                            </span>
                            <span className="text-[0.62rem] text-zinc-500 font-mono lowercase">
                              {booking.userEmail || 'admin-allocated'}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4.5 px-6 font-serif">
                        <span className="text-zinc-200 block text-sm">{booking.roomTitle}</span>
                        <span className="text-[0.6rem] text-zinc-550 font-mono">Chamber #{booking.roomId}</span>
                      </td>
                      <td className="py-4.5 px-6 text-zinc-400 font-mono">
                        {booking.checkIn}
                      </td>
                      <td className="py-4.5 px-6 text-zinc-400 font-mono">
                        {booking.checkOut}
                      </td>
                      <td className="py-4.5 px-6 text-zinc-400">
                        {booking.guests} {booking.guests > 1 ? 'mugs' : 'mug'}
                      </td>
                      <td className="py-4.5 px-6 text-amber-100 font-mono font-medium">
                        {formatCurrency(booking.totalCost)}
                      </td>
                      <td className="py-4.5 px-6">
                        {booking.status === 'Confirmed' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.62rem] font-bold tracking-wider uppercase bg-emerald-950/20 text-emerald-400 border border-emerald-500/10 shadow-[0_0_8px_rgba(16,185,129,0.05)]">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                            Confirmed
                          </span>
                        )}
                        {booking.status === 'Pending' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.62rem] font-bold tracking-wider uppercase bg-amber-950/20 text-amber-500 border border-amber-500/10">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                            Pending
                          </span>
                        )}
                        {booking.status === 'Cancelled' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.62rem] font-bold tracking-wider uppercase bg-red-950/10 text-red-500 border border-red-500/10">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                            Cancelled
                          </span>
                        )}
                        {booking.status === 'Rejected' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.62rem] font-bold tracking-wider uppercase bg-red-950/20 text-red-500 border border-red-500/10">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                            Rejected
                          </span>
                        )}
                        {booking.status === 'Completed' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.62rem] font-bold tracking-wider uppercase bg-purple-950/20 text-purple-400 border border-purple-500/10">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                            Completed
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          {booking.status === 'Pending' ? (
                            <>
                              {/* Approve Button */}
                              <button
                                onClick={() => handleApprove(booking.id)}
                                title="Approve booking and allocate keys"
                                className="flex items-center gap-1.5 px-2.5 py-1.5 bg-emerald-950/20 hover:bg-emerald-950/45 border border-emerald-500/20 hover:border-emerald-500/40 text-emerald-400 font-serif font-bold tracking-wider text-[0.65rem] uppercase rounded-md cursor-pointer transition-colors"
                              >
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Approve</span>
                              </button>
                              
                              {/* Reject Button */}
                              <button
                                onClick={() => handleReject(booking.id)}
                                title="Decline reservation hold"
                                className="flex items-center gap-1.5 px-2.5 py-1.5 bg-red-950/20 hover:bg-red-950/45 border border-red-500/20 hover:border-red-500/40 text-red-400 font-serif font-bold tracking-wider text-[0.65rem] uppercase rounded-md cursor-pointer transition-colors"
                              >
                                <X className="w-3.5 h-3.5 text-red-400" />
                                <span>Reject</span>
                              </button>
                            </>
                          ) : (
                            <button
                              onClick={() => handleViewRoomDetail(booking.roomId)}
                              title="Inspect chamber details"
                              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-zinc-950 hover:bg-zinc-900 border border-zinc-850 hover:border-amber-500/10 text-zinc-400 hover:text-amber-100 rounded-md cursor-pointer transition-colors text-[0.65rem]"
                            >
                              <Eye className="w-3.5 h-3.5 text-zinc-500 group-hover:text-amber-500" />
                              <span>View Details</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* table summary segment */}
        <div className="flex items-center justify-between p-5 border-t border-zinc-900/80 bg-zinc-950/20 text-[0.68rem] text-zinc-500 font-mono">
          <span>Showing 1 to {filteredBookings.length} of {bookings.length} reservations</span>
          <div className="flex items-center gap-2 text-zinc-400">
            <button disabled className="p-1.5 bg-zinc-950 border border-zinc-900 rounded opacity-40 cursor-not-allowed">❮</button>
            <span className="px-3 py-1 bg-purple-950/40 border border-purple-500/20 text-amber-200 rounded">1</span>
            <button disabled className="p-1.5 bg-[#060607] border border-zinc-900 rounded opacity-40 cursor-not-allowed">❯</button>
          </div>
        </div>

      </div>

    </div>
  );
}
