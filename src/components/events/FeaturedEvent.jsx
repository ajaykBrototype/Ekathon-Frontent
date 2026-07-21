import React from 'react';
import { Clock, MapPin, Users, ArrowRight, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function formatDateTime(dateStr, timeStr) {
  if (!dateStr) return '';
  try {
    const [y, m, d] = dateStr.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    const datePart = date.toLocaleDateString('en-US', options);
    if (!timeStr) return datePart;
    const [h, min] = timeStr.split(':').map(Number);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    return `${datePart} · ${h12}:${String(min).padStart(2, '0')} ${ampm}`;
  } catch {
    return dateStr;
  }
}

function getTimeStatus(dateStr, timeStr) {
  if (!dateStr || !timeStr) return null;
  try {
    const [y, m, d] = dateStr.split('-').map(Number);
    const [h, min] = timeStr.split(':').map(Number);
    const eventDate = new Date(y, m - 1, d, h, min);
    const now = new Date();
    const diffMs = eventDate - now;
    if (diffMs < 0) return 'Started';
    const diffH = Math.floor(diffMs / 3600000);
    const diffMin = Math.floor((diffMs % 3600000) / 60000);
    if (diffH === 0) return `Starts in ${diffMin}m`;
    if (diffH < 24) return `Starts in ${diffH}h`;
    const diffDays = Math.floor(diffH / 24);
    return `In ${diffDays} day${diffDays > 1 ? 's' : ''}`;
  } catch {
    return null;
  }
}

export default function FeaturedEvent({ event, onCreate }) {
  const navigate = useNavigate();
  if (!event) {
    // Empty state when no events exist
    return (
      <div className="border-2 border-black border-dashed bg-white flex flex-col items-center justify-center py-20 px-6 text-center gap-6">
        <div className="w-16 h-16 border-2 border-black bg-[#FFD500] flex items-center justify-center shadow-[4px_4px_0_0_rgb(0,0,0)]">
          <span className="text-2xl font-black">+</span>
        </div>
        <div>
          <h2 className="text-xl font-black uppercase tracking-tight text-black mb-2">No Events Yet</h2>
          <p className="text-sm text-gray-600">Be the first to create a campus event!</p>
        </div>
        <button
          onClick={onCreate}
          className="flex items-center gap-2 px-8 py-3 border-2 border-black bg-[#FFD500] text-xs font-black uppercase tracking-widest shadow-[4px_4px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
        >
          <span>Create First Event</span>
          <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
        </button>
      </div>
    );
  }

  const timeStatus = getTimeStatus(event.date, event.time);

  return (
    <div
      className="relative border-2 border-black overflow-hidden flex flex-col md:flex-row min-h-[240px]"
      aria-label={`Featured event: ${event.name}`}
    >
      {/* Left – visual panel */}
      <div
        className="w-full md:w-2/5 min-h-[180px] flex-shrink-0 relative overflow-hidden"
        style={{
          background: event.bannerImage
            ? `url(${event.bannerImage}) center/cover no-repeat`
            : 'linear-gradient(135deg, #1a1a1a 0%, #333 100%)',
        }}
      >
        {/* Trending badge */}
        {event.isTrending && (
          <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-[#FFD500] border-2 border-black px-3 py-1 shadow-[2px_2px_0_0_rgb(0,0,0)]">
            <span className="w-2 h-2 rounded-full bg-black animate-pulse inline-block" />
            <span className="text-[10px] font-black uppercase tracking-widest text-black">Trending Today</span>
          </div>
        )}

        {/* Decorative grid overlay */}
        {!event.bannerImage && (
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
        )}
      </div>

      {/* Right – info panel */}
      <div
        className="flex-1 border-t-2 md:border-t-0 md:border-l-2 border-black p-6 flex flex-col justify-between"
        style={{ backgroundColor: event.bannerColor ?? '#FFD500' }}
      >
        <div className="flex flex-col gap-3">
          {timeStatus && (
            <div className="inline-flex items-center gap-1.5 border-2 border-black bg-white px-3 py-1 self-start shadow-[2px_2px_0_0_rgb(0,0,0)]">
              <Clock className="w-3.5 h-3.5" strokeWidth={2.5} />
              <span className="text-[10px] font-black uppercase tracking-widest">{timeStatus}</span>
            </div>
          )}

          <h2 className="text-2xl md:text-3xl font-black text-black leading-tight tracking-tight">
            {event.name}
          </h2>

          {event.description && (
            <p className="text-sm text-black/70 leading-relaxed line-clamp-2">{event.description}</p>
          )}

          <div className="flex flex-col gap-1.5">
            {event.venue && (
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-black/80">
                <MapPin className="w-3.5 h-3.5 flex-shrink-0" strokeWidth={2} />
                <span>{event.venue}</span>
              </div>
            )}
            {event.date && (
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-black/80">
                <Clock className="w-3.5 h-3.5 flex-shrink-0" strokeWidth={2} />
                <span>{formatDateTime(event.date, event.time)}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t-2 border-black/20">
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-black" strokeWidth={2} />
            <span className="text-xs font-black text-black">{event.attendees} Joining</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate(`/events/${event.id}/chat`)}
              className="flex items-center gap-2 px-4 py-2.5 border-2 border-black bg-white text-black text-xs font-black uppercase tracking-widest shadow-[3px_3px_0_0_rgba(0,0,0,0.4)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
              aria-label="Open chat room"
            >
              <MessageSquare className="w-4 h-4" strokeWidth={2.5} />
              Chat
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 border-2 border-black bg-black text-[#FFD500] text-xs font-black uppercase tracking-widest shadow-[3px_3px_0_0_rgba(0,0,0,0.4)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all">
              Join Now
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
