/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Calendar, Compass, Clock, Heart, HelpCircle, ShieldCheck, Mail, ArrowRight, ShieldAlert, Sparkles, MessageCircleCode } from 'lucide-react';
import { Booking, AppView } from '../types';
import { formatCurrency, formatDateBeautifully, getAssetUrl } from '../utils';

interface MyBookingsViewProps {
  bookings: Booking[];
  onCancelBooking: (bookingId: string) => void;
  onSelectRoom: (roomId: string) => void;
  setView: (view: AppView, scrollToChambers?: boolean) => void;
}

export default function MyBookingsView({
  bookings,
  onCancelBooking,
  onSelectRoom,
  setView
}: MyBookingsViewProps) {
  const [activeTab, setActiveTab] = React.useState<'All' | 'Upcoming' | 'Past' | 'Cancelled'>('All');
  const [specialRequestText, setSpecialRequestText] = React.useState('');
  const [requestSending, setRequestSending] = React.useState(false);
  const [confirmCancelId, setConfirmCancelId] = React.useState<string | null>(null);
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const handleSendSpecialRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!specialRequestText) return;
    setRequestSending(true);
    setTimeout(() => {
      showToast(`Your special request: "${specialRequestText}" has been sent to the Barkeeper. A messaging raven will confirm soon!`);
      setSpecialRequestText('');
      setRequestSending(false);
    }, 800);
  };

  const handleSupportClick = () => {
    showToast("Barkeeper Support Line is active! Send a dispatch pigeon or check our help logs. We are in 24/7 service.");
  };

  // Filter bookings based on tab selection
  const filteredBookings = bookings.filter(booking => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Upcoming') return booking.status === 'Confirmed' || booking.status === 'Pending';
    if (activeTab === 'Past') return booking.status === 'Completed';
    if (activeTab === 'Cancelled') return booking.status === 'Cancelled';
    return true;
  });

  return (
    <div className="flex-1 py-8 px-4 sm:px-6 md:px-8 bg-[#030304] text-zinc-100 overflow-y-auto h-full text-left font-sans">
      
      {/* Title Header */}
      <div className="pb-6 border-b border-zinc-900/80">
        <h2 className="font-serif text-2.5xl sm:text-3xl text-amber-100 font-semibold tracking-wide">
          My Bookings
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 font-light">
          View and manage all your reservations.
        </p>
      </div>

      {/* Main content grid: Bookings list on Left, Side warnings/reminders on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
        
        {/* Left Part: Filters & List of bookings */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Tabs Filter Bar matching Image 7 exactly */}
          <div className="flex items-center gap-2 border-b border-zinc-900">
            {[
              { id: 'All', label: 'All Reservations' },
              { id: 'Upcoming', label: 'Upcoming' },
              { id: 'Past', label: 'Past Stays' },
              { id: 'Cancelled', label: 'Cancelled' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-3 text-xs tracking-wider font-semibold border-b-2 transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-purple-500 text-amber-100'
                    : 'border-transparent text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Bookings List Display */}
          <div className="flex flex-col gap-6">
            
            {filteredBookings.length > 0 ? (
              filteredBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-[#0b0b0e] border border-zinc-900 rounded-2xl overflow-hidden p-5 sm:p-6 shadow-xl relative group hover:border-[#1e1333] transition-colors"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5.5 items-center">
                    
                    {/* Room Image */}
                    <div className="md:col-span-4 relative aspect-[16:10] rounded-xl overflow-hidden bg-zinc-950 border border-zinc-900/60">
                      <img
                        src={
                          booking.roomId === 'golden-griffin'
                            ? getAssetUrl('golden_griffin_suite')
                            : (booking.roomId === 'silver-hunter' ? getAssetUrl('silver_hunter_chamber') : getAssetUrl('moonlight_haven'))
                        }
                        alt={booking.roomTitle}
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Booking metadata */}
                    <div className="md:col-span-5 flex flex-col text-left space-y-2">
                      <div className="flex items-center gap-3">
                        <h3 className="font-serif text-base sm:text-lg text-amber-200 tracking-wide font-medium">
                          {booking.roomTitle}
                        </h3>
                        <span className={`inline-flex px-2 py-0.5 text-[0.55rem] font-bold tracking-wider uppercase rounded-full border ${
                          booking.status === 'Confirmed'
                            ? 'bg-emerald-950/40 text-emerald-400 border-emerald-500/20'
                            : (booking.status === 'Pending'
                              ? 'bg-amber-950/40 text-amber-400 border-amber-500/20'
                              : (booking.status === 'Cancelled'
                                ? 'bg-red-950/20 text-red-405 border-red-500/10'
                                : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                              ))
                        }`}>
                          {booking.status}
                        </span>
                      </div>

                      <p className="text-xs text-zinc-500 font-mono">
                        Booking ID:{' '}
                        <span className="text-zinc-300 font-semibold">{booking.bookingId}</span>
                      </p>

                      <div className="pt-2 grid grid-cols-2 gap-3.5 border-t border-zinc-900/40">
                        <div>
                          <span className="text-[0.58rem] text-zinc-500 uppercase tracking-widest font-mono block">Check-In</span>
                          <span className="text-xs text-zinc-300 font-medium">{booking.checkIn}</span>
                        </div>
                        <div>
                          <span className="text-[0.58rem] text-zinc-500 uppercase tracking-widest font-mono block">Check-Out</span>
                          <span className="text-xs text-zinc-300 font-medium">{booking.checkOut}</span>
                        </div>
                      </div>

                      <p className="text-[0.68rem] text-zinc-500 pt-1 font-light flex flex-wrap items-center gap-1.5">
                        <span>Booked on {formatDateBeautifully(booking.bookedOn)} for</span>
                        {booking.guestName ? (
                          <span className="text-amber-400 font-medium">
                            {booking.guestName} ({booking.guests} {booking.guests > 1 ? 'guests' : 'guest'})
                          </span>
                        ) : (
                          <span>{booking.guests} {booking.guests > 1 ? 'guests' : 'guest'}</span>
                        )}
                      </p>
                    </div>

                    {/* Actions and total prices on far right side */}
                    <div className="md:col-span-3 flex flex-col md:items-end justify-center pt-4 md:pt-0 md:border-l md:border-zinc-900/40 md:pl-6 space-y-3">
                      
                      <div className="text-left md:text-right">
                        <span className="text-[0.62rem] text-zinc-500 uppercase block font-mono">Total Cost</span>
                        <span className="font-serif text-lg sm:text-xl text-amber-300 font-bold block mt-0.5">
                          {formatCurrency(booking.totalCost)}
                        </span>
                      </div>

                      {/* View details and cancel triggers */}
                      <div className="w-full flex flex-col gap-2">
                        <button
                          onClick={() => onSelectRoom(booking.roomId)}
                          className="w-full py-2.5 bg-zinc-900 hover:bg-[#1a1c22] border border-zinc-800 text-zinc-300 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer text-center block"
                        >
                          View Details
                        </button>

                         {/* Cancellations enabled only for non-cancelled and non-completed stays */}
                        {booking.status !== 'Cancelled' && booking.status !== 'Completed' && (
                          <div className="w-full">
                            {confirmCancelId === booking.id ? (
                              <div className="bg-red-950/10 border border-red-500/20 rounded-lg p-2.5 mt-1">
                                <p className="text-[0.68rem] text-red-300 font-medium text-center pb-2">
                                  Confirm cancellation?
                                </p>
                                <div className="grid grid-cols-2 gap-2 text-center text-[0.68rem]">
                                  <button
                                    onClick={() => {
                                      onCancelBooking(booking.id);
                                      setConfirmCancelId(null);
                                      showToast(`Reservation for ${booking.roomTitle} has been cancelled successfully.`);
                                    }}
                                    className="py-1.5 bg-red-950/60 hover:bg-red-900/40 border border-red-850/40 text-red-200 uppercase tracking-wider font-semibold rounded cursor-pointer transition-all"
                                  >
                                    Yes
                                  </button>
                                  <button
                                    onClick={() => setConfirmCancelId(null)}
                                    className="py-1.5 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 uppercase tracking-wider font-semibold rounded cursor-pointer transition-all"
                                  >
                                    No
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <button
                                onClick={() => setConfirmCancelId(booking.id)}
                                className="w-full py-2.5 border border-red-955 hover:border-[#ff4d4d] text-red-400 hover:bg-red-950/15 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer text-center block focus:outline-none"
                              >
                                Cancel Booking
                              </button>
                            )}
                          </div>
                        )}
                      </div>

                    </div>

                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-20 bg-[#07070a]/40 border border-zinc-900 border-dashed rounded-2xl p-6.5">
                <span className="text-4xl">🦉</span>
                <h4 className="font-serif text-base text-zinc-300 mt-4 tracking-wider">
                  No Reservations Logged
                </h4>
                <p className="text-xs text-zinc-500 max-w-sm mx-auto font-light leading-relaxed mt-2">
                  No records matching '{activeTab}' category. Secure any cozy lodging on the Browse segment.
                </p>
                <button
                  onClick={() => setView('dashboard')}
                  className="mt-6 px-5 py-2.5 bg-[#1e1333] border border-amber-500/20 text-amber-300 hover:border-amber-500/50 text-xs font-semibold uppercase tracking-wider rounded transition-all cursor-pointer"
                >
                  Embark on Lodging Booking
                </button>
              </div>
            )}

          </div>

        </div>

        {/* Right Part: Side Widget panels matching Image 7 exactly */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Quick Actions Panel */}
          <div className="bg-[#0b0b0d] border border-zinc-900 rounded-2xl p-5 text-left shadow-lg">
            <h3 className="font-serif text-xs tracking-[0.2em] text-amber-500 uppercase font-semibold mb-4">
              Quick Actions
            </h3>
            
            <div className="flex flex-col text-xs divide-y divide-zinc-900/80">
              {/* Item 1 */}
              <button
                onClick={() => setView('dashboard', true)}
                className="flex items-center justify-between py-3.5 text-zinc-300 hover:text-amber-300 text-left cursor-pointer group"
              >
                <span>Browse Chambers</span>
                <span className="text-zinc-500 group-hover:translate-x-1.5 transition-transform">➔</span>
              </button>

              {/* Special Request Box Form (Interactive!) */}
              <div className="py-4">
                <span className="font-sans text-[0.72rem] font-semibold text-zinc-400 uppercase tracking-wider select-none">
                  Special Requests
                </span>
                <p className="text-[0.62rem] text-zinc-500 font-light mt-1 mb-3.5">
                  Request custom details like magical stoves, longsword racks, dragon-balm, or wine stock.
                </p>
                <form onSubmit={handleSendSpecialRequest} className="space-y-2">
                  <textarea
                    rows={2}
                    value={specialRequestText}
                    onChange={(e) => setSpecialRequestText(e.target.value)}
                    placeholder="E.g. Plentiful wood logs for fireplace, please."
                    className="w-full bg-[#050506] border border-zinc-800 text-xs text-amber-100 placeholder-zinc-650 p-2 rounded focus:outline-none focus:border-amber-500/35 resize-none"
                  />
                  <button
                    type="submit"
                    disabled={!specialRequestText || requestSending}
                    className="w-full py-2 bg-gradient-to-r from-purple-950/45 to-indigo-950/45 hover:from-purple-900/50 hover:to-indigo-900/50 text-amber-100/90 text-[0.65rem] font-semibold uppercase tracking-widest rounded border border-purple-500/20 disabled:opacity-40 transition-all cursor-pointer"
                  >
                    {requestSending ? 'Sending raven...' : 'Submit Request'}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Important Reminders Panel */}
          <div className="bg-[#0b0b0d] border border-zinc-900 rounded-2xl p-5 text-left shadow-lg">
            <h3 className="font-serif text-xs tracking-[0.2em] text-amber-500 uppercase font-semibold mb-4">
              Important Reminders
            </h3>

            <div className="space-y-4">
              {/* Item 1 */}
              <div className="flex items-start gap-3 text-left">
                <span className="text-amber-500/80 mt-0.5 text-xs">🔔</span>
                <div>
                  <h4 className="text-xs text-amber-100/95 font-semibold font-serif uppercase tracking-wider">
                    Check-in Time
                  </h4>
                  <p className="text-[0.68rem] text-zinc-500 mt-1 leading-relaxed">
                    Check-in starts at 2:00 PM. Our gate sentries welcome travelers at any twilight hour.
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-start gap-3 text-left">
                <span className="text-amber-500/80 mt-0.5 text-xs">🔔</span>
                <div>
                  <h4 className="text-xs text-amber-100/95 font-semibold font-serif uppercase tracking-wider">
                    Check-out Time
                  </h4>
                  <p className="text-[0.68rem] text-zinc-500 mt-1 leading-relaxed">
                    Check-out is until 11:00 AM. Late check-out available for high tier guild level members.
                  </p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="flex items-start gap-3 text-left">
                <span className="text-amber-500/80 mt-0.5 text-xs">🛡️</span>
                <div>
                  <h4 className="text-xs text-amber-100/95 font-semibold font-serif uppercase tracking-wider">
                    Cancellation Policy
                  </h4>
                  <p className="text-[0.68rem] text-zinc-500 mt-1 leading-relaxed">
                    You can cancel or modify your booking up to 24 hours before check-in for a full coin purse refund.
                  </p>
                </div>
              </div>
            </div>

            <div className="h-[1px] bg-zinc-900 my-4 text-left"></div>
            
             <button
              onClick={() => showToast("Standard Cancellation Policy: Unspent nights refunded completely in golden tokens; cancellations within 24 hours incur a flat single night holding fee.")}
              className="text-[0.68rem] font-semibold text-purple-400 hover:text-purple-300 font-mono transition-colors cursor-pointer block text-left"
            >
              View Full Policy ➔
            </button>
          </div>

          {/* Need help banner at the bottom of Image 7 */}
          <div className="bg-[#0b0b0d] border border-zinc-900 rounded-2xl p-5 text-left shadow-lg space-y-4">
            <div className="flex items-start gap-3">
              <span className="p-2 bg-purple-950/20 border border-purple-500/10 text-purple-400 text-xs rounded-xl">💬</span>
              <div>
                <h4 className="text-xs font-serif text-amber-100 tracking-wider">
                  Need help with your booking?
                </h4>
                <p className="text-[0.68rem] text-zinc-500 leading-normal mt-1 font-light">
                  Our staff of skilled clerks is available 24/7 to assist with room upgrades, dragon safety or spells shields.
                </p>
              </div>
            </div>
            
            <button
              onClick={handleSupportClick}
              className="w-full py-2 bg-transparent text-amber-100 text-[0.68rem] font-semibold uppercase tracking-widest rounded border border-zinc-800 hover:border-amber-500/40 hover:bg-zinc-900/20 transition-all cursor-pointer font-serif text-center"
            >
              Contact Support
            </button>
          </div>

        </div>

      </div>

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-100 bg-[#0b0b0e]/95 backdrop-blur border border-amber-500/20 px-5 py-4 rounded-xl shadow-2xl max-w-sm text-left flex items-start gap-3 transition-opacity">
          <div className="text-purple-400 text-lg flex-shrink-0">✦</div>
          <div>
            <p className="text-xs text-amber-140/90 leading-relaxed font-light">{toastMessage}</p>
          </div>
        </div>
      )}

    </div>
  );
}
