import React from 'react';

export default function MessageBubble({ message, isMe }) {
  return (
    <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} max-w-[70%] ${isMe ? 'self-end' : 'self-start'}`}>
      <div
        className={`px-4 py-3 text-sm font-medium leading-relaxed border-2 border-black ${
          isMe
            ? 'bg-[#FFD500] shadow-[3px_3px_0_0_rgb(0,0,0)]'
            : 'bg-white shadow-[3px_3px_0_0_rgb(0,0,0)]'
        }`}
      >
        {message.text}
      </div>
      <span className="text-[10px] text-gray-500 font-semibold mt-1 px-1">
        {message.time}
      </span>
    </div>
  );
}
