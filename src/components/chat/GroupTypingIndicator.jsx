import React from 'react';

export default function GroupTypingIndicator({ users }) {
  if (!users || users.length === 0) return null;

  const names = users.map((u) => u.name.split(' ')[0]).join(', ');
  const label = `${names} ${users.length === 1 ? 'is' : 'are'} typing`;

  return (
    <div className="flex items-center gap-2 px-2 py-1 self-start" aria-live="polite" aria-label={label}>
      {/* Animated dots */}
      <div className="flex items-center gap-1 bg-white border-2 border-black px-3 py-2 shadow-[2px_2px_0_0_rgb(0,0,0)]">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="block w-1.5 h-1.5 rounded-full bg-black"
            style={{
              animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
      <span className="text-[10px] font-semibold text-gray-500 italic">{label}</span>

      <style>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-4px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
