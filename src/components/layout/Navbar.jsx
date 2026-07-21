import React from 'react';
import { Bell } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const NAV_LINKS = [
  { label: 'HOME', to: '/home', key: 'home' },
  { label: 'CHAT', to: '/chat', key: 'chat' },
  { label: 'EVENTS', to: '/events', key: 'events' },
  { label: 'COMPLAINT BOX', to: '/complaints', key: 'complaint-box' },
];

export default function Navbar({ activePage }) {
  const navigate = useNavigate();

  return (
    <nav className="w-full border-b-2 border-black bg-[#F6F5F2] h-[72px] px-6 md:px-12 flex items-center justify-between sticky top-0 z-50">
      {/* Brand */}
      <Link to="/home" className="text-xl font-extrabold tracking-tight text-black uppercase hover:opacity-80 transition-opacity">
        Campus Connect
      </Link>

      {/* Center Links */}
      <div className="hidden md:flex items-center space-x-10">
        {NAV_LINKS.map(({ label, to, key }) => {
          const isActive = activePage === key;
          return (
            <Link
              key={label}
              to={to}
              className={`text-sm font-extrabold relative pb-1 transition-colors ${
                isActive ? 'text-black' : 'text-[#6B7280] hover:text-black'
              }`}
            >
              {label}
              {isActive && (
                <div className="absolute -bottom-1 left-0 right-0 h-1 bg-[#FFD500]" />
              )}
            </Link>
          );
        })}
      </div>

      {/* Right Actions */}
      <div className="flex items-center space-x-4">
        <button className="text-black hover:text-[#6B7280] transition-colors focus:outline-none" aria-label="Notifications">
          <Bell strokeWidth={2.5} className="w-5 h-5" />
        </button>

        {/* Profile Button */}
        <button
          onClick={() => navigate('/profile')}
          className={`flex items-center space-x-2 border-2 border-black px-4 py-2 text-[11px] font-extrabold tracking-widest uppercase transition-all
            ${activePage === 'profile'
              ? 'bg-[#CCFF00] shadow-none'
              : 'bg-white shadow-[2px_2px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]'
            }`}
          aria-label="Profile"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
          </svg>
          <span className="hidden sm:inline">Profile</span>
        </button>
      </div>
    </nav>
  );
}
