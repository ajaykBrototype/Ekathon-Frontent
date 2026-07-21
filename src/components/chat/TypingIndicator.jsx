import React from 'react';

export default function TypingIndicator() {
  return (
    <div className="flex items-center space-x-1 px-1">
      <span className="text-xs font-bold text-gray-500">typing</span>
      <span className="flex items-end space-x-0.5 pb-0.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-1 h-1 bg-gray-500 rounded-full animate-bounce"
            style={{ animationDelay: `${i * 0.15}s`, animationDuration: '0.8s' }}
          />
        ))}
      </span>
    </div>
  );
}
