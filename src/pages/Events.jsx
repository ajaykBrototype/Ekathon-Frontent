import React, { useState, useCallback } from 'react';
import { Plus, Calendar, Search, Filter } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import FeaturedEvent from '../components/events/FeaturedEvent';
import EventCard from '../components/events/EventCard';
import EventModal from '../components/events/EventModal';
import DeleteEventModal from '../components/events/DeleteEventModal';
import { useEvents } from '../hooks/useEvents';

// ---------------------------------------------------------------------------
// Category filter tabs
// ---------------------------------------------------------------------------
const ALL_CATEGORIES = ['All', 'Workshop', 'Music', 'Sports', 'Hackathon', 'Cultural', 'Academic', 'Social', 'General'];

export default function Events() {
  const { events, createEvent, updateEvent, deleteEvent, getFeaturedEvent } = useEvents();

  const [modal, setModal] = useState({ type: null, event: null });
  // type: 'create' | 'edit' | 'delete' | null

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  // ── Handlers ────────────────────────────────────────────────────────────
  const openCreate  = useCallback(() => setModal({ type: 'create', event: null }), []);
  const openEdit    = useCallback((ev) => setModal({ type: 'edit',   event: ev }),  []);
  const openDelete  = useCallback((ev) => setModal({ type: 'delete', event: ev }),  []);
  const closeModal  = useCallback(() => setModal({ type: null, event: null }),       []);

  const handleSave = useCallback(
    (data) => {
      if (modal.type === 'create') {
        createEvent(data);
      } else if (modal.type === 'edit' && modal.event) {
        updateEvent(modal.event.id, data);
      }
      closeModal();
    },
    [modal, createEvent, updateEvent, closeModal]
  );

  const handleDelete = useCallback(
    (id) => { deleteEvent(id); },
    [deleteEvent]
  );

  // ── Derived data ─────────────────────────────────────────────────────────
  const featuredEvent = getFeaturedEvent();

  const filteredEvents = events.filter((ev) => {
    const matchSearch = !search.trim() ||
      ev.name.toLowerCase().includes(search.toLowerCase()) ||
      ev.description?.toLowerCase().includes(search.toLowerCase()) ||
      ev.venue?.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === 'All' || ev.category === categoryFilter;
    return matchSearch && matchCat;
  });

  // Non-featured cards
  const gridEvents = filteredEvents.filter((ev) => ev.id !== featuredEvent?.id);

  return (
    <div className="min-h-screen bg-[#F6F5F2] flex flex-col">
      <Navbar activePage="events" />

      <main className="flex-grow px-4 md:px-10 lg:px-16 xl:px-24 py-10 max-w-[1280px] mx-auto w-full">

        {/* ── Page header ── */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-black uppercase leading-none tracking-tight">
              Campus
              <br />
              Events
            </h1>
            <p className="text-sm text-gray-600 mt-2 font-medium">
              Discover, Join, and Connect with Students.
            </p>
          </div>

          <button
            onClick={openCreate}
            id="btn-create-event"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-black bg-[#FFD500] text-xs font-black uppercase tracking-widest shadow-[4px_4px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all self-start sm:self-auto"
            aria-label="Create new event"
          >
            <Plus className="w-4 h-4" strokeWidth={2.5} />
            Create Event
          </button>
        </div>

        {/* ── Search & Filter Bar ── */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events by name, location..."
              className="w-full border-2 border-black bg-white pl-10 pr-4 py-2.5 text-sm font-medium text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FFD500]"
              aria-label="Search events"
            />
          </div>

          {/* Category dropdown */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="border-2 border-black bg-white pl-10 pr-8 py-2.5 text-sm font-bold text-black appearance-none focus:outline-none focus:ring-2 focus:ring-[#FFD500] cursor-pointer"
              aria-label="Filter by category"
            >
              {ALL_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        {/* ── Category Pills ── */}
        <div className="flex flex-wrap gap-2 mb-8 overflow-x-auto pb-1">
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-1.5 border-2 text-[10px] font-black uppercase tracking-widest transition-all
                ${categoryFilter === cat
                  ? 'bg-black text-[#FFD500] border-black shadow-[2px_2px_0_0_rgb(0,0,0)]'
                  : 'bg-white text-black border-black hover:bg-[#FFD500] hover:shadow-[2px_2px_0_0_rgb(0,0,0)]'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ── Featured Event ── */}
        <section className="mb-8" aria-label="Featured event">
          <FeaturedEvent event={featuredEvent} onCreate={openCreate} />
        </section>

        {/* ── Events Grid ── */}
        <section aria-label="All events">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-black uppercase tracking-widest text-black">
              All Events
              <span className="ml-2 text-gray-400">({filteredEvents.length})</span>
            </h2>
          </div>

          {gridEvents.length === 0 ? (
            <div className="border-2 border-black border-dashed py-16 flex flex-col items-center gap-4 text-center">
              <Calendar className="w-10 h-10 text-gray-300" strokeWidth={1.5} />
              <div>
                <p className="text-sm font-black text-gray-400 uppercase tracking-widest">No events found</p>
                <p className="text-xs text-gray-400 mt-1">
                  {search
                    ? 'Try a different search term or clear filters.'
                    : 'Create the first event using the button above.'}
                </p>
              </div>
              {!search && (
                <button
                  onClick={openCreate}
                  className="px-6 py-2.5 border-2 border-black bg-[#FFD500] text-xs font-black uppercase tracking-widest hover:shadow-[3px_3px_0_0_rgb(0,0,0)] transition-all mt-2"
                >
                  + Create Event
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {gridEvents.map((ev) => (
                <EventCard
                  key={ev.id}
                  event={ev}
                  isOwner
                  onEdit={openEdit}
                  onDelete={openDelete}
                />
              ))}
            </div>
          )}
        </section>

        {/* Bottom spacing */}
        <div className="h-16" />
      </main>

      {/* ── Modals ── */}
      {(modal.type === 'create' || modal.type === 'edit') && (
        <EventModal
          mode={modal.type}
          event={modal.event}
          onClose={closeModal}
          onSave={handleSave}
        />
      )}

      {modal.type === 'delete' && (
        <DeleteEventModal
          event={modal.event}
          onClose={closeModal}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
}
