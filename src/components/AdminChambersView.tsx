/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Plus, Search, Pencil, Eye, Trash2, X, SlidersHorizontal, BedSingle, Sparkles, MapPin, Users, Coins } from 'lucide-react';
import { AppView, Room } from '../types';

interface AdminChambersViewProps {
  rooms: Room[];
  setRooms: React.Dispatch<React.SetStateAction<Room[]>>;
  setView: (view: AppView) => void;
  setSelectedRoomId: (id: string) => void;
}

export default function AdminChambersView({ rooms, setRooms, setView, setSelectedRoomId }: AdminChambersViewProps) {
  const [search, setSearch] = React.useState('');
  const [categoryFilter, setCategoryFilter] = React.useState('All');
  const [statusFilter, setStatusFilter] = React.useState('All');

  // Modal and Form States
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [modalMode, setModalMode] = React.useState<'create' | 'edit'>('create');
  const [selectedRoom, setSelectedRoom] = React.useState<Room | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = React.useState<string | null>(null);

  // Form Fields
  const [title, setTitle] = React.useState('');
  const [category, setCategory] = React.useState<'Premium Suite' | 'Hunter Chamber' | 'Mystical Lodge' | 'Standard Room'>('Standard Room');
  const [price, setPrice] = React.useState(1500);
  const [floor, setFloor] = React.useState('Ground Floor');
  const [maxGuests, setMaxGuests] = React.useState(2);
  const [description, setDescription] = React.useState('');
  const [longDescription, setLongDescription] = React.useState('');
  const [isAvailable, setIsAvailable] = React.useState(true);

  // Filters logic
  const filteredRooms = React.useMemo(() => {
    return rooms.filter((room) => {
      const matchSearch = room.title.toLowerCase().includes(search.toLowerCase()) || 
                          room.description.toLowerCase().includes(search.toLowerCase());
      
      const matchCategory = categoryFilter === 'All' || room.category === categoryFilter;
      
      const matchStatus = statusFilter === 'All' || 
                           (statusFilter === 'Active' && room.available) || 
                           (statusFilter === 'Maintenance' && !room.available);
      
      return matchSearch && matchCategory && matchStatus;
    });
  }, [rooms, search, categoryFilter, statusFilter]);

  const openCreateModal = () => {
    setModalMode('create');
    setSelectedRoom(null);
    setTitle('Elven Canopy Suite');
    setCategory('Premium Suite');
    setPrice(2100);
    setFloor('Second Floor');
    setMaxGuests(4);
    setDescription('A celestial sanctuary suspended high among the whispering woods.');
    setLongDescription('Adorned with gold leaf trims, organic wood pillars, and beautiful fireside benches. This luxury suite is soundproofed and features a starlight-seeking skylight window.');
    setIsAvailable(true);
    setIsModalOpen(true);
  };

  const openEditModal = (room: Room) => {
    setModalMode('edit');
    setSelectedRoom(room);
    setTitle(room.title);
    setCategory(room.category);
    setPrice(room.price);
    setFloor(room.floor);
    setMaxGuests(room.maxGuests);
    setDescription(room.description);
    setLongDescription(room.longDescription || '');
    setIsAvailable(room.available);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (modalMode === 'create') {
      const newRoom: Room = {
        id: `room-${Date.now()}`,
        title,
        category,
        description,
        longDescription: longDescription || description,
        price,
        rating: 5.0,
        reviewsCount: 0,
        floor,
        amenities: ['King-sized Bed', 'Free Wi-Fi', 'Private Bathroom', 'Mini Bar'], // standard boilerplate amenities
        images: ['moonlight-haven-main'], // fallback image
        maxGuests,
        available: isAvailable
      };

      const updated = [...rooms, newRoom];
      setRooms(updated);
      try {
        localStorage.setItem('gh_rooms_per_turn', JSON.stringify(updated));
      } catch (err) {}
    } else if (modalMode === 'edit' && selectedRoom) {
      const updated = rooms.map((r) => {
        if (r.id === selectedRoom.id) {
          return {
            ...r,
            title,
            category,
            price,
            floor,
            maxGuests,
            description,
            longDescription: longDescription || description,
            available: isAvailable
          };
        }
        return r;
      });
      setRooms(updated);
      try {
        localStorage.setItem('gh_rooms_per_turn', JSON.stringify(updated));
      } catch (err) {}
    }

    setIsModalOpen(false);
  };

  const handleDelete = (roomId: string) => {
    setDeleteConfirmId(roomId);
  };

  const handleViewChamberDetail = (roomId: string) => {
    setSelectedRoomId(roomId);
    setView('chamber-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
      
      {/* Upper bar & Action Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div className="space-y-1">
          <h2 className="font-serif font-bold text-3xl text-amber-100 tracking-wide">
            Manage Chambers
          </h2>
          <p className="text-xs text-zinc-400">
            Add, edit, or remove chambers and manage room information.
          </p>
        </div>
        <div>
          <button
            onClick={openCreateModal}
            className="flex items-center gap-2 px-5 py-3 bg-[#1e1333] border border-amber-500/35 hover:border-amber-500/80 text-amber-100/90 hover:text-amber-100 text-xs font-serif font-semibold uppercase tracking-[0.15em] rounded-lg cursor-pointer shadow-[0_4px_15px_rgba(30,19,51,0.4)] transition-all transform hover:scale-[1.02]"
          >
            <Plus className="w-4 h-4 text-amber-400" />
            <span>Add Chamber</span>
          </button>
        </div>
      </div>

      {/* Filters Strip */}
      <div className="bg-[#0b0b0e] border border-zinc-900 rounded-2xl p-5 mb-6 flex flex-col md:flex-row gap-4 items-center">
        
        {/* Search Input bar */}
        <div className="relative w-full md:flex-1">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-650">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search chambers..."
            className="w-full bg-zinc-950/70 border border-zinc-900 focus:border-amber-500/30 rounded-lg pl-10 pr-4 py-2.5 text-xs text-amber-100 placeholder-zinc-600 focus:outline-none transition-colors"
          />
        </div>

        {/* Dropdown Category Filter */}
        <div className="w-full md:w-48">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full bg-zinc-950/70 border border-zinc-900 focus:border-amber-500/30 rounded-lg px-3 py-2.5 text-xs text-amber-100 focus:outline-none cursor-pointer"
          >
            <option value="All">All Types</option>
            <option value="Premium Suite">Premium Suite</option>
            <option value="Hunter Chamber">Hunter Chamber</option>
            <option value="Mystical Lodge">Mystical Lodge</option>
            <option value="Standard Room">Standard Room</option>
          </select>
        </div>

        {/* Dropdown status filter */}
        <div className="w-full md:w-48">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full bg-[#060607] border border-zinc-900 focus:border-amber-500/30 rounded-lg px-3 py-2.5 text-xs text-amber-100 focus:outline-none cursor-pointer"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Maintenance">Maintenance</option>
          </select>
        </div>

        {/* Decorative filters icon */}
        <div className="hidden md:flex p-2.5 bg-zinc-950 border border-zinc-900 rounded-lg text-zinc-500">
          <SlidersHorizontal className="w-4.5 h-4.5" />
        </div>

      </div>

      {/* Main Listing Table */}
      <div className="bg-[#0b0b0e] border border-zinc-900 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          {filteredRooms.length === 0 ? (
            <div className="py-24 text-center text-zinc-500 text-xs font-mono space-y-2">
              <p>🛡️ No chamber registry accounts found matching the criteria.</p>
              <button onClick={() => { setSearch(''); setCategoryFilter('All'); setStatusFilter('All'); }} className="text-purple-400 font-bold hover:underline">
                Clear all filters
              </button>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-900/60 text-zinc-400 font-mono text-[0.68rem] uppercase tracking-wider bg-zinc-950/30">
                  <th className="py-4.5 px-6 font-semibold">Chamber</th>
                  <th className="py-4.5 px-6 font-semibold">Type</th>
                  <th className="py-4.5 px-6 font-semibold">Location</th>
                  <th className="py-4.5 px-6 font-semibold">Capacity</th>
                  <th className="py-4.5 px-6 font-semibold">Price / Night</th>
                  <th className="py-4.5 px-6 font-semibold">Status</th>
                  <th className="py-4.5 px-6 font-semibold text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900/40 text-xs font-sans">
                {filteredRooms.map((room) => {
                  return (
                    <tr key={room.id} className="hover:bg-zinc-900/10 transition-colors">
                      <td className="py-4 px-6 text-zinc-300 font-medium max-w-sm">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-zinc-950 rounded-lg overflow-hidden border border-zinc-950 flex-shrink-0">
                            {/* Standard placeholders map inside utils to simple asset icons */}
                            <span className="w-full h-full bg-gradient-to-br from-amber-950/40 to-zinc-950 flex items-center justify-center text-amber-500/80 font-serif font-bold text-lg border-r border-b border-zinc-900">
                              {room.title.charAt(0)}
                            </span>
                          </div>
                          <div className="flex flex-col text-left">
                            <span className="font-serif text-sm text-zinc-100 group-hover:text-amber-200">
                              {room.title}
                            </span>
                            <span className="text-[0.66rem] text-zinc-550 truncate max-w-xs mt-0.5">
                              {room.description}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-purple-950/20 text-purple-400 border border-purple-500/5 text-[0.65rem] font-bold uppercase tracking-wider">
                          {room.category}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-zinc-400 font-mono">
                        {room.floor}
                      </td>
                      <td className="py-4 px-6 text-zinc-400">
                        {room.maxGuests} Guests
                      </td>
                      <td className="py-4 px-6 text-amber-100 font-mono font-medium">
                        {formatCurrency(room.price)}
                      </td>
                      <td className="py-4 px-6">
                        {room.available ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.62rem] font-bold tracking-wider uppercase bg-emerald-950/20 text-emerald-400 border border-emerald-500/10 shadow-[0_0_8px_rgba(16,185,129,0.05)]">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                            Active
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.62rem] font-bold tracking-wider uppercase bg-amber-950/20 text-amber-500 border border-amber-500/10">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                            Maintenance
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => openEditModal(room)}
                            title="Edit Chamber details"
                            className="p-2 bg-purple-950/20 hover:bg-purple-950/40 border border-purple-500/10 hover:border-purple-500/30 text-purple-400 rounded-lg cursor-pointer transition-colors"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleViewChamberDetail(room.id)}
                            title="View Public listing details"
                            className="p-2 bg-amber-950/20 hover:bg-amber-950/40 border border-amber-500/10 hover:border-amber-500/30 text-amber-500 rounded-lg cursor-pointer transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(room.id)}
                            title="Delete Chamber listing"
                            className="p-2 bg-red-950/20 hover:bg-red-950/40 border border-red-500/10 hover:border-red-500/30 text-red-400 rounded-lg cursor-pointer transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
        
        {/* Table summary segment */}
        <div className="flex items-center justify-between p-5 border-t border-zinc-900/80 bg-zinc-950/20 text-[0.68rem] text-zinc-500 font-mono">
          <span>Showing 1 to {filteredRooms.length} of {rooms.length} chambers</span>
          <div className="flex items-center gap-2 text-zinc-400">
            <button disabled className="p-1.5 bg-zinc-950 border border-zinc-900 rounded opacity-40 cursor-not-allowed">❮</button>
            <span className="px-3 py-1 bg-purple-950/40 border border-purple-500/20 text-amber-200 rounded">1</span>
            <button disabled className="p-1.5 bg-zinc-950 border border-zinc-900 rounded opacity-40 cursor-not-allowed">❯</button>
          </div>
        </div>
      </div>

      {/* Pristine modal drawer overlay for Create/Edit */}
      {isModalOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity">
          
          <div className="w-full max-w-2xl bg-[#0c0c0e] border border-zinc-900 rounded-2xl shadow-[0_15px_45px_rgba(0,0,0,0.95)] overflow-hidden text-left relative flex flex-col max-h-[90vh]">
            
            {/* Modal Title Banner Header */}
            <div className="p-6 border-b border-zinc-900 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-amber-500">⬥</span>
                <h3 className="font-serif font-semibold text-lg text-amber-100 tracking-wider">
                  {modalMode === 'create' ? 'Add New Chamber Record' : 'Edit Chamber Record'}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-zinc-500 hover:text-amber-100 hover:bg-zinc-900/40 rounded-lg cursor-pointer transition-colors"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Modal scroll contents */}
            <form onSubmit={handleSave} className="overflow-y-auto p-6 space-y-6 flex-1 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                
                {/* Title input */}
                <div className="space-y-2 text-left">
                  <label className="text-[0.66rem] font-bold tracking-wider text-zinc-400 uppercase select-none font-mono">
                    Chamber Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    placeholder="e.g. Dragon's Rest, Ranger Cabin"
                    className="w-full bg-[#060607] border border-zinc-800 focus:border-amber-500/40 rounded-lg px-3 py-3 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none transition-colors"
                  />
                </div>

                {/* Category Selection */}
                <div className="space-y-2 text-left">
                  <label className="text-[0.66rem] font-bold tracking-wider text-zinc-400 uppercase select-none font-mono">
                    Category Type
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-[#060607] border border-zinc-800 focus:border-amber-500/40 rounded-lg px-3 py-3 text-xs text-amber-100 focus:outline-none cursor-pointer"
                  >
                    <option value="Premium Suite">Premium Suite</option>
                    <option value="Hunter Chamber">Hunter Chamber</option>
                    <option value="Mystical Lodge">Mystical Lodge</option>
                    <option value="Standard Room">Standard Room</option>
                  </select>
                </div>

                {/* Price input */}
                <div className="space-y-2 text-left">
                  <label className="text-[0.66rem] font-bold tracking-wider text-zinc-400 uppercase select-none font-mono">
                    Price per Night (PHP ₱)
                  </label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    required
                    min={500}
                    max={50000}
                    className="w-full bg-[#060607] border border-zinc-800 focus:border-amber-500/40 rounded-lg px-3 py-3 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none transition-colors"
                  />
                </div>

                {/* Floor input */}
                <div className="space-y-2 text-left">
                  <label className="text-[0.66rem] font-bold tracking-wider text-zinc-400 uppercase select-none font-mono">
                    Location Floor
                  </label>
                  <input
                    type="text"
                    value={floor}
                    onChange={(e) => setFloor(e.target.value)}
                    required
                    placeholder="e.g. Ground Floor, Basement Level"
                    className="w-full bg-[#060607] border border-zinc-800 focus:border-amber-500/40 rounded-lg px-3 py-3 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none transition-colors"
                  />
                </div>

                {/* Capacity Guests */}
                <div className="space-y-2 text-left">
                  <label className="text-[0.66rem] font-bold tracking-wider text-zinc-400 uppercase select-none font-mono">
                    Max Capacity (Guests)
                  </label>
                  <input
                    type="number"
                    value={maxGuests}
                    onChange={(e) => setMaxGuests(Number(e.target.value))}
                    required
                    min={1}
                    max={10}
                    className="w-full bg-[#060607] border border-zinc-800 focus:border-amber-500/40 rounded-lg px-3 py-3 text-xs text-amber-100 focus:outline-none"
                  />
                </div>

                {/* Status Available Toggle */}
                <div className="space-y-2 text-left flex flex-col justify-end">
                  <label className="text-[0.66rem] font-bold tracking-wider text-zinc-400 uppercase select-none font-mono mb-2">
                    Availability / Status
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group select-none py-1.5">
                    <input
                      type="checkbox"
                      checked={isAvailable}
                      onChange={(e) => setIsAvailable(e.target.checked)}
                      className="w-4 h-4 rounded text-purple-600 bg-zinc-900 border-zinc-800 focus:ring-0 focus:ring-offset-0 cursor-pointer accent-purple-500"
                    />
                    <span className="text-zinc-300 font-medium group-hover:text-amber-100 transition-colors">
                      Active (Checked means available for guest reservations)
                    </span>
                  </label>
                </div>

              </div>

              {/* Description */}
              <div className="space-y-2 text-left">
                <label className="text-[0.66rem] font-bold tracking-wider text-zinc-400 uppercase select-none font-mono">
                  Short Tagline Description
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  placeholder="A quiet rustic cabin for rangers..."
                  className="w-full bg-[#060607] border border-zinc-800 focus:border-amber-500/40 rounded-lg px-3 py-3 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none transition-colors"
                />
              </div>

              {/* Long Description */}
              <div className="space-y-2 text-left">
                <label className="text-[0.66rem] font-bold tracking-wider text-zinc-400 uppercase select-none font-mono">
                  Long Narrative Description (Immersive Lore)
                </label>
                <textarea
                  value={longDescription}
                  onChange={(e) => setLongDescription(e.target.value)}
                  rows={4}
                  placeholder="Provide rich details about this magical room, the window orientation, layout structure, furniture trims, or soundproof soundscapes..."
                  className="w-full bg-[#060607] border border-zinc-800 focus:border-amber-500/40 rounded-lg px-3 py-3 text-xs text-amber-100 placeholder-zinc-700 focus:outline-none resize-none transition-colors"
                />
              </div>

              {/* Footer actions inside modalities */}
              <div className="pt-4 border-t border-zinc-900/80 flex items-center justify-end gap-3.5">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 bg-zinc-900 hover:bg-[#1a1c22] border border-zinc-800 text-zinc-300 hover:text-white rounded-lg transition-colors cursor-pointer text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#1e1333] border border-amber-500/25 hover:border-amber-500/50 text-amber-100 font-semibold rounded-lg transition-colors cursor-pointer text-xs uppercase tracking-wider"
                >
                  Save Record
                </button>
              </div>

            </form>

          </div>

        </div>
      )}

      {/* Custom Delete Confirmation Modal */}
      {deleteConfirmId && (() => {
        const roomToDelete = rooms.find(r => r.id === deleteConfirmId);
        return (
          <div className="fixed inset-0 z-110 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md transition-opacity">
            <div className="w-full max-w-md bg-[#0c0c0e] border border-red-500/25 rounded-2xl shadow-[0_20px_50px_rgba(239,68,68,0.15)] overflow-hidden text-left relative p-6 space-y-6">
              <div className="flex items-center gap-3 text-red-400">
                <Trash2 className="w-6 h-6 animate-pulse" />
                <h3 className="font-serif font-semibold text-lg text-red-100 tracking-wider">
                  Destroy Chamber Listing?
                </h3>
              </div>
              <div className="space-y-3.5 text-xs text-zinc-350 font-sans leading-relaxed">
                <p>
                  You are about to permanently strip <span className="text-amber-100 font-serif font-semibold">"{roomToDelete?.title}"</span> from the guild registry.
                </p>
                <div className="bg-red-500/5 border border-red-500/10 rounded-xl p-3 text-red-300 flex items-start gap-2.5">
                  <span className="text-sm">⚠️</span>
                  <p className="text-[0.68rem] leading-normal font-light">
                    This action is absolutely irreversible. All current or pending reservations associated with this listing might become orphan.
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-end gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => setDeleteConfirmId(null)}
                  className="px-4.5 py-2.5 bg-zinc-900 hover:bg-[#1a1c22] border border-zinc-800 text-zinc-300 hover:text-white rounded-lg transition-colors cursor-pointer text-xs"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const updated = rooms.filter(r => r.id !== deleteConfirmId);
                    setRooms(updated);
                    try {
                      localStorage.setItem('gh_rooms_per_turn', JSON.stringify(updated));
                    } catch (err) {}
                    setDeleteConfirmId(null);
                  }}
                  className="px-4.5 py-2.5 bg-red-950/40 hover:bg-red-900/40 border border-red-500/30 text-red-200 font-semibold rounded-lg transition-colors cursor-pointer text-xs uppercase tracking-wider"
                >
                  Permanently Delete
                </button>
              </div>
            </div>
          </div>
        );
      })()}

    </div>
  );
}
