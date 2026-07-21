import React from 'react';
import { ArrowLeft, Users, MoreVertical } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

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

export default function GroupChatHeader({ event, onlineCount, onMembersToggle }) {
  const navigate = useNavigate();
  const catStyle = CATEGORY_COLORS[event?.category] ?? CATEGORY_COLORS.General;

  return (
    <header className="h-[68px] bg-[#F6F5F2] border-b-2 border-black flex items-center px-4 md:px-6 justify-between shrink-0 z-20">
      {/* Left cluster */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={() => navigate('/events')}
          className="text-black hover:opacity-60 transition-opacity focus:outline-none shrink-0"
          aria-label="Back to events"
        >
          <ArrowLeft strokeWidth={2.5} className="w-5 h-5" />
        </button>

        {/* Event icon */}
        <div
          className="w-10 h-10 border-2 border-black flex items-center justify-center text-lg shrink-0 font-black shadow-[2px_2px_0_0_rgb(0,0,0)]"
          style={{ background: catStyle.bg, color: catStyle.text }}
          aria-hidden="true"
        >
          #
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-sm font-extrabold text-black leading-tight truncate max-w-[160px] sm:max-w-none">
              {event?.name ?? 'Event Chat'}
            </p>
            {event?.category && (
              <span
                className="hidden sm:inline-block px-2 py-0.5 border border-black text-[8px] font-black uppercase tracking-widest"
                style={{ background: catStyle.bg, color: catStyle.text }}
              >
                {event.category}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 mt-0.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span className="text-[10px] font-bold text-green-600 tracking-wide">
              {onlineCount} online
            </span>
          </div>
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={onMembersToggle}
          className="flex items-center gap-1.5 border-2 border-black bg-white px-3 py-2 text-[10px] font-extrabold tracking-widest uppercase hover:bg-[#FFD500] transition-colors focus:outline-none shadow-[2px_2px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
          aria-label="Toggle members panel"
        >
          <Users strokeWidth={2.5} className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Members</span>
        </button>

        <button
          className="w-9 h-9 flex items-center justify-center border-2 border-black bg-white hover:bg-gray-100 transition-colors focus:outline-none"
          aria-label="More options"
        >
          <MoreVertical strokeWidth={2.5} className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
