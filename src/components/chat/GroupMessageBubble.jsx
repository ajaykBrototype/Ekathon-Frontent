import React from 'react';
import { CheckCheck } from 'lucide-react';

// ── Date Divider ─────────────────────────────────────────────────────────────
export function DateDivider({ label }) {
  return (
    <div className="flex items-center gap-3 py-2 px-2" role="separator" aria-label={label}>
      <div className="flex-1 h-px bg-gray-300" />
      <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 shrink-0 border border-gray-300 px-3 py-0.5">
        {label}
      </span>
      <div className="flex-1 h-px bg-gray-300" />
    </div>
  );
}

// ── System Message ─────────────────────────────────────────────────────────────
export function SystemMessage({ text }) {
  return (
    <div className="flex justify-center my-1">
      <span className="text-[10px] font-semibold text-gray-500 bg-gray-100 border border-gray-200 px-4 py-1">
        {text}
      </span>
    </div>
  );
}

// ── Avatar ─────────────────────────────────────────────────────────────────────
function Avatar({ sender, size = 8 }) {
  return (
    <div
      className={`w-${size} h-${size} border-2 border-black flex items-center justify-center text-[10px] font-black shrink-0 select-none`}
      style={{ background: sender.color, color: sender.textColor }}
      aria-label={sender.name}
    >
      {sender.initials}
    </div>
  );
}

// ── Main Bubble ─────────────────────────────────────────────────────────────────
export default function GroupMessageBubble({ message, showSender = true, isConsecutive = false }) {
  const { sender, text, time, isMe } = message;

  if (isMe) {
    return (
      <div className={`flex justify-end items-end gap-2 ${isConsecutive ? 'mt-0.5' : 'mt-3'}`}>
        <div className="flex flex-col items-end max-w-[72%] sm:max-w-[55%]">
          <div
            className="px-4 py-2.5 text-sm font-medium leading-relaxed border-2 border-black bg-[#FFD500] shadow-[3px_3px_0_0_rgb(0,0,0)] break-words"
            style={{ wordBreak: 'break-word' }}
          >
            {text}
          </div>
          <div className="flex items-center gap-1 mt-1 px-1">
            <span className="text-[10px] text-gray-500 font-semibold">{time}</span>
            <CheckCheck className="w-3 h-3 text-blue-500" strokeWidth={2.5} />
          </div>
        </div>
        <Avatar sender={sender} size={8} />
      </div>
    );
  }

  return (
    <div className={`flex items-end gap-2 ${isConsecutive ? 'mt-0.5' : 'mt-3'}`}>
      {/* Avatar — hidden on consecutive messages to create threading feel */}
      <div className="w-8 shrink-0 flex items-end">
        {!isConsecutive ? (
          <Avatar sender={sender} size={8} />
        ) : (
          <div className="w-8 h-8" /> // spacer
        )}
      </div>

      <div className="flex flex-col max-w-[72%] sm:max-w-[55%]">
        {/* Sender name — only on first bubble in a sequence */}
        {showSender && !isConsecutive && (
          <span
            className="text-[10px] font-black uppercase tracking-wide mb-1"
            style={{ color: sender.color === '#FFD500' || sender.color === '#CCFF00' ? '#b08800' : sender.color }}
          >
            {sender.name}
          </span>
        )}
        <div
          className="px-4 py-2.5 text-sm font-medium leading-relaxed border-2 border-black bg-white shadow-[3px_3px_0_0_rgb(0,0,0)] break-words"
          style={{ wordBreak: 'break-word' }}
        >
          {text}
        </div>
        <span className="text-[10px] text-gray-400 font-semibold mt-1 px-1">{time}</span>
      </div>
    </div>
  );
}
