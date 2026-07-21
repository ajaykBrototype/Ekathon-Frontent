import React from 'react';
import { CalendarDays, MapPin, Users, MessageSquare, Pencil, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function formatDate(dateStr, timeStr) {
  if (!dateStr) return '';
  try {
    const [y, m, d] = dateStr.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    const monthName = date.toLocaleString('default', { month: 'short' });
    let suffix = '';
    if (timeStr) {
      const [h, min] = timeStr.split(':').map(Number);
      const ampm = h >= 12 ? 'PM' : 'AM';
      const h12 = h % 12 || 12;
      suffix = `, ${h12}:${String(min).padStart(2, '0')} ${ampm}`;
    }
    return `${monthName} ${d}${suffix}`;
  } catch {
    return dateStr;
  }
}

// Category badge color map
const CATEGORY_COLORS = {
  Hackathon: { bg: '#CCFF00', text: '#000' },
  Workshop:  { bg: '#FFD500', text: '#000' },
  Music:     { bg: '#fff',    text: '#000' },
  Sports:    { bg: '#4ECDC4', text: '#000' },
  Cultural:  { bg: '#FF6B6B', text: '#fff' },
  Academic:  { bg: '#1a1a1a', text: '#fff' },
  Social:    { bg: '#e0e0e0', text: '#000' },
  General:   { bg: '#e0e0e0', text: '#000' },
};

// ---------------------------------------------------------------------------
// EventCard
// ---------------------------------------------------------------------------
export default function EventCard({ event, isOwner = true, onEdit, onDelete }) {
  const navigate = useNavigate();
  const { bg: catBg, text: catText } = CATEGORY_COLORS[event.category] ?? CATEGORY_COLORS.General;

  return (
    <article
      className="group border-2 border-black bg-white flex flex-col h-full shadow-[4px_4px_0_0_rgb(0,0,0)] hover:shadow-[2px_2px_0_0_rgb(0,0,0)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-150"
      aria-label={`Event: ${event.name}`}
    >
      {/* Banner */}
      <div
        className="relative w-full h-36 border-b-2 border-black flex-shrink-0 overflow-hidden"
        style={{
          background: event.bannerImage
            ? `url(${event.bannerImage}) center/cover no-repeat`
            : event.bannerColor ?? '#FFD500',
        }}
      >
        {/* Category badge */}
        <span
          className="absolute top-2 left-2 px-2.5 py-0.5 border-2 border-black text-[9px] font-black uppercase tracking-widest"
          style={{ background: catBg, color: catText }}
        >
          {event.category}
        </span>

        {/* Owner controls */}
        {isOwner && (
          <div className="absolute top-2 right-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(event)}
              className="w-7 h-7 bg-white border-2 border-black flex items-center justify-center hover:bg-[#FFD500] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
              aria-label={`Edit ${event.name}`}
            >
              <Pencil className="w-3.5 h-3.5 text-black" strokeWidth={2.5} />
            </button>
            <button
              onClick={() => onDelete(event)}
              className="w-7 h-7 bg-white border-2 border-black flex items-center justify-center hover:bg-red-500 hover:border-red-500 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              aria-label={`Delete ${event.name}`}
            >
              <Trash2 className="w-3.5 h-3.5 text-black hover:text-white" strokeWidth={2.5} />
            </button>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <h3 className="text-base font-black text-black leading-tight">{event.name}</h3>

        {event.description && (
          <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">{event.description}</p>
        )}

        <div className="flex flex-col gap-1.5 mt-auto">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-gray-700">
            <CalendarDays className="w-3.5 h-3.5 flex-shrink-0" strokeWidth={2} />
            <span>{formatDate(event.date, event.time)}</span>
          </div>
          {event.venue && (
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-gray-700">
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" strokeWidth={2} />
              <span className="truncate">{event.venue}</span>
            </div>
          )}
        </div>

        {/* Attendees */}
        <div className="flex items-center gap-1.5 pt-2 border-t border-gray-200">
          <Users className="w-3.5 h-3.5 text-gray-600" strokeWidth={2} />
          <span className="text-[11px] font-black text-gray-700">{event.attendees} Joining</span>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="border-t-2 border-black px-4 py-2.5 flex items-center justify-between">
        <button
          onClick={() => navigate(`/events/${event.id}/chat`)}
          className="text-[11px] font-black uppercase tracking-wider text-black hover:text-[#FFD500] hover:bg-black transition-colors px-3 py-1 w-full flex items-center justify-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
          aria-label={`Open chat room for ${event.name}`}
        >
          <MessageSquare className="w-3 h-3" strokeWidth={2.5} />
          Chat Room
        </button>
      </div>
    </article>
  );
}
