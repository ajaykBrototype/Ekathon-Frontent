import React from 'react';
import { X } from 'lucide-react';

function MemberRow({ member, isMe }) {
  return (
    <div className="flex items-center gap-3 py-2 px-3 hover:bg-[#FFD500]/10 transition-colors group">
      {/* Avatar */}
      <div
        className="w-9 h-9 border-2 border-black flex items-center justify-center text-xs font-black shrink-0"
        style={{ background: member.color, color: member.textColor }}
        aria-hidden="true"
      >
        {member.initials}
      </div>

      {/* Name */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-extrabold text-black leading-tight truncate">
          {member.name}
          {isMe && (
            <span className="ml-1.5 text-[8px] font-black uppercase tracking-widest border border-black px-1 py-0.5 text-gray-500">
              You
            </span>
          )}
        </p>
        <p className="text-[9px] text-green-600 font-bold uppercase tracking-wide mt-0.5">● Online</p>
      </div>
    </div>
  );
}

export default function MembersPanel({ members, onClose, isOpen }) {
  return (
    <>
      {/* Overlay backdrop (mobile) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Slide-in panel */}
      <aside
        className={`fixed top-0 right-0 h-full w-72 bg-[#F6F5F2] border-l-2 border-black z-40 flex flex-col transform transition-transform duration-200 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Members panel"
        aria-hidden={!isOpen}
      >
        {/* Panel Header */}
        <div className="h-[68px] flex items-center justify-between px-4 border-b-2 border-black shrink-0">
          <h2 className="text-sm font-black uppercase tracking-widest text-black">
            Members
            <span className="ml-2 text-gray-400 font-bold">{members.length}</span>
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 border-2 border-black bg-white flex items-center justify-center hover:bg-red-50 transition-colors focus:outline-none"
            aria-label="Close members panel"
          >
            <X strokeWidth={2.5} className="w-4 h-4" />
          </button>
        </div>

        {/* Online section */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-3 py-2">
            <p className="text-[9px] font-black uppercase tracking-[0.15em] text-gray-400 mb-1">
              Online — {members.length}
            </p>
          </div>

          <div className="divide-y divide-gray-100">
            {members.map((m) => (
              <MemberRow key={m.id} member={m} isMe={m.id === 'me'} />
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t-2 border-black px-4 py-3 shrink-0">
          <p className="text-[9px] text-gray-500 font-medium text-center tracking-wide">
            All members are anonymised in this chat
          </p>
        </div>
      </aside>
    </>
  );
}
