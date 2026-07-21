import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const navigate = useNavigate();
  return (
    <div className="relative min-h-[calc(100vh-72px)] bg-[#F6F5F2] flex flex-col items-center justify-center px-4 overflow-hidden">
      
      {/* Top Left Angle Bracket Decoration */}
      <div className="absolute top-10 left-10 w-24 h-24 border-t-4 border-l-4 border-gray-200 pointer-events-none hidden md:block"></div>
      
      {/* Bottom Right Angle Bracket Decoration */}
      <div className="absolute bottom-10 right-10 w-24 h-24 border-b-4 border-r-4 border-gray-200 pointer-events-none hidden md:block"></div>

      <div className="flex flex-col items-center text-center max-w-[800px] z-10 w-full mb-12">
        {/* Tiny tag label */}
        <div className="border border-black px-4 py-1.5 mb-8 bg-transparent inline-flex">
          <span className="text-[10px] font-bold tracking-[0.2em] text-black uppercase">
            Anonymous & Secure
          </span>
        </div>

        {/* Big Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-[5rem] font-black text-black leading-none tracking-tight mb-8">
          MEET SOMEONE{' '}
          <span className="bg-[#FFD500] border-[3px] border-black px-3 py-1 inline-block mt-2 sm:mt-0 shadow-[4px_4px_0_0_rgb(0,0,0)] md:shadow-[6px_6px_0_0_rgb(0,0,0)] -rotate-1 relative -top-1">
            NEW.
          </span>
        </h1>

        {/* Description paragraph */}
        <p className="text-gray-700 text-base md:text-lg lg:text-[19px] font-medium leading-relaxed max-w-[640px] mb-12">
          Real conversations with real students, completely anonymous. No profiles, no pressure, just connection.
        </p>

        {/* Primary CTA wrapped in extra div to handle drop shadow properly if preferred, or direct on button */}
        <button
          onClick={() => navigate('/chat')}
          className="flex items-center justify-center space-x-3 bg-[#FFD500] text-black font-extrabold text-sm md:text-base border-[3px] border-black px-8 py-4 sm:px-12 sm:py-5 shadow-[6px_6px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px] transition-all w-full max-w-[320px]">
          <span>START CHAT</span>
          <ArrowRight strokeWidth={3} className="w-5 h-5 md:w-6 md:h-6" />
        </button>
      </div>

      {/* Online Status Widget */}
      <div className="border-[3px] border-black bg-[#F6F5F2] px-6 py-3 flex flex-col items-center shadow-[4px_4px_0_0_rgb(0,0,0)] z-10 mt-8">
        <div className="flex items-center space-x-2 mb-1">
          <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-black hidden"></div>
          <span className="text-[11px] font-extrabold tracking-wide uppercase text-black">
            247 Students Online
          </span>
        </div>
        <span className="text-[10px] font-semibold text-gray-600">
          Average wait time: 5 seconds
        </span>
      </div>

    </div>
  );
}
