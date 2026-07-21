import React, { useState } from 'react';
import { Smile, Send } from 'lucide-react';

export default function ChatInput({ onSend, onSkip }) {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text.trim());
    setText('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-[72px] bg-[#F6F5F2] border-t-2 border-black flex items-center px-4 gap-3 shrink-0">
      {/* Skip Button */}
      <button
        onClick={onSkip}
        className="shrink-0 border-2 border-black bg-white px-5 py-2.5 text-xs font-extrabold tracking-widest uppercase shadow-[3px_3px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
      >
        Skip
      </button>

      {/* Message input area */}
      <div className="flex-1 flex items-center border-2 border-black bg-white px-4 h-[46px] gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          className="flex-1 bg-transparent text-sm font-medium text-black placeholder-gray-400 focus:outline-none"
        />
        <button
          type="button"
          className="text-gray-400 hover:text-black transition-colors focus:outline-none shrink-0"
          aria-label="Emoji"
        >
          <Smile strokeWidth={2} className="w-5 h-5" />
        </button>
      </div>

      {/* Send Button */}
      <button
        onClick={handleSend}
        disabled={!text.trim()}
        className="shrink-0 border-2 border-black bg-[#FFD500] px-6 py-2.5 text-xs font-extrabold tracking-widest uppercase shadow-[3px_3px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all disabled:opacity-40 disabled:pointer-events-none flex items-center space-x-2"
      >
        <span>SEND</span>
      </button>
    </div>
  );
}
