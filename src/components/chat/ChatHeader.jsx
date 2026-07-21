import React from 'react';
import { ArrowLeft, Flag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ChatHeader({ onRevealRequest, onReport }) {
  const navigate = useNavigate();

  return (
    <header className="h-[72px] bg-[#F6F5F2] border-b-2 border-black flex items-center px-4 md:px-6 justify-between shrink-0">
      {/* Left: back + stranger info */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate('/home')}
          className="text-black hover:opacity-60 transition-opacity focus:outline-none"
          aria-label="Go back"
        >
          <ArrowLeft strokeWidth={2.5} className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3">
          {/* Avatar */}
          <div className="w-10 h-10 border-2 border-black bg-white flex items-center justify-center shadow-[2px_2px_0_0_rgb(0,0,0)] shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
          </div>

          <div>
            <p className="text-sm font-extrabold text-black leading-none">Stranger</p>
            <div className="flex items-center space-x-1 mt-1">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-[10px] font-bold text-green-600 tracking-wide uppercase">Online</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right: reveal + report */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onRevealRequest}
          className="hidden sm:flex items-center space-x-2 border-2 border-black bg-[#FFD500] px-4 py-2 text-[11px] font-extrabold tracking-widest uppercase shadow-[3px_3px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
        >
          Reveal Request
        </button>
        <button
          onClick={onReport}
          className="w-9 h-9 flex items-center justify-center border-2 border-black bg-white hover:bg-red-50 transition-colors focus:outline-none"
          aria-label="Report"
        >
          <Flag strokeWidth={2.5} className="w-4 h-4 text-red-500" />
        </button>
      </div>
    </header>
  );
}
