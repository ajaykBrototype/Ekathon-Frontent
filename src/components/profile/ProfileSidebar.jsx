import React, { useRef, useState } from 'react';
import { Upload } from 'lucide-react';

const USER = {
  username: 'alex_walker_99',
  fullName: 'Alex Walker',
  email: 'a.walker@campus.edu',
  batch: 'BootCamp 2025',
  memberSince: 'Sept 2022',
};

const STATS = [
  { label: 'USERNAME', value: USER.username },
  { label: 'FULL NAME', value: USER.fullName },
  { label: 'EMAIL', value: USER.email },
  { label: 'BATCH', value: USER.batch },
  { label: 'MEMBER SINCE', value: USER.memberSince },
];

export default function ProfileSidebar() {
  const [avatar, setAvatar] = useState(null);
  const fileRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatar(URL.createObjectURL(file));
  };

  return (
    <aside className="w-full md:w-[260px] shrink-0 bg-[#F5F1E8] border-2 border-black p-6 flex flex-col items-center shadow-[4px_4px_0_0_rgb(0,0,0)]">
      {/* Avatar */}
      <div className="w-[140px] h-[140px] border-2 border-black overflow-hidden bg-gray-200 mb-4 shrink-0">
        {avatar ? (
          <img src={avatar} alt="Profile" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#d4cfc4]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-16 h-16 text-gray-500">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
          </div>
        )}
      </div>

      {/* Upload Button */}
      <button
        onClick={() => fileRef.current?.click()}
        className="flex items-center space-x-2 text-[11px] font-extrabold tracking-widest uppercase text-black hover:opacity-70 transition-opacity mb-6"
      >
        <Upload strokeWidth={2.5} className="w-3.5 h-3.5" />
        <span>Upload Photo</span>
      </button>
      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />

      {/* Divider */}
      <div className="w-full border-t-2 border-black mb-4" />

      {/* Stats */}
      <div className="w-full flex flex-col gap-4">
        {STATS.map(({ label, value }) => (
          <div key={label} className="border-b border-black pb-3">
            <p className="text-[9px] font-extrabold tracking-widest uppercase text-gray-500 mb-0.5">{label}</p>
            <p className="text-sm font-bold text-black">{value}</p>
          </div>
        ))}
      </div>
    </aside>
  );
}
