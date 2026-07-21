import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Smile } from 'lucide-react';

// Minimal emoji set for the picker
const EMOJIS = [
  '😄','😂','🔥','👍','❤️','🎉','😮','😢','😡','🤔',
  '🙌','🎊','💪','✅','💯','🤝','👏','🥳','😎','🫡',
  '🚀','⚡','🎶','💡',
];

export default function GroupChatInput({ onSend }) {
  const [text, setText] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const textareaRef = useRef(null);
  const emojiRef = useRef(null);
  const MAX_CHARS = 500;

  // Auto-grow textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`; // max ~4 lines
  }, [text]);

  // Close emoji picker when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (emojiRef.current && !emojiRef.current.contains(e.target)) {
        setShowEmoji(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSend = useCallback(() => {
    const trimmed = text.trim();
    if (!trimmed || trimmed.length > MAX_CHARS) return;
    onSend(trimmed);
    setText('');
    setShowEmoji(false);
    textareaRef.current?.focus();
  }, [text, onSend]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const insertEmoji = (emoji) => {
    if (text.length >= MAX_CHARS) return;
    setText((prev) => prev + emoji);
    setShowEmoji(false);
    textareaRef.current?.focus();
  };

  const remaining = MAX_CHARS - text.length;
  const isOverLimit = remaining < 0;

  return (
    <div className="bg-[#F6F5F2] border-t-2 border-black px-3 py-3 shrink-0">
      <div className="flex items-end gap-3 max-w-4xl mx-auto">
        {/* Emoji Picker */}
        <div className="relative shrink-0" ref={emojiRef}>
          <button
            type="button"
            onClick={() => setShowEmoji((v) => !v)}
            className={`w-9 h-9 flex items-center justify-center border-2 border-black transition-colors focus:outline-none ${
              showEmoji ? 'bg-[#FFD500]' : 'bg-white hover:bg-gray-100'
            }`}
            aria-label="Toggle emoji picker"
            aria-expanded={showEmoji}
          >
            <Smile strokeWidth={2} className="w-4 h-4" />
          </button>

          {showEmoji && (
            <div className="absolute bottom-full left-0 mb-2 bg-white border-2 border-black shadow-[4px_4px_0_0_rgb(0,0,0)] p-2 z-50 w-64">
              <div className="grid grid-cols-8 gap-1">
                {EMOJIS.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => insertEmoji(emoji)}
                    className="w-7 h-7 flex items-center justify-center text-lg hover:bg-[#FFD500] transition-colors focus:outline-none"
                    aria-label={`Insert ${emoji}`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Textarea + char count */}
        <div className="flex-1 relative">
          <div className="flex items-end border-2 border-black bg-white px-3 py-2 gap-2">
            <textarea
              ref={textareaRef}
              rows={1}
              value={text}
              onChange={(e) => setText(e.target.value.slice(0, MAX_CHARS + 10))}
              onKeyDown={handleKeyDown}
              placeholder="Type a message… (Enter to send, Shift+Enter for new line)"
              className="flex-1 bg-transparent text-sm font-medium text-black placeholder-gray-400 focus:outline-none resize-none leading-5 max-h-28 overflow-y-auto"
              maxLength={MAX_CHARS + 10}
              aria-label="Chat message input"
            />
          </div>
          {/* Character count — only shown near limit */}
          {remaining <= 80 && (
            <span
              className={`absolute bottom-full right-0 mb-1 text-[9px] font-bold px-1 ${
                isOverLimit ? 'text-red-500' : 'text-gray-400'
              }`}
            >
              {remaining}
            </span>
          )}
        </div>

        {/* Send button */}
        <button
          type="button"
          onClick={handleSend}
          disabled={!text.trim() || isOverLimit}
          className="shrink-0 w-10 h-10 border-2 border-black bg-[#FFD500] flex items-center justify-center shadow-[3px_3px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all disabled:opacity-40 disabled:pointer-events-none focus:outline-none"
          aria-label="Send message"
        >
          <Send strokeWidth={2.5} className="w-4 h-4" />
        </button>
      </div>

      {/* Hint */}
      <p className="text-center text-[9px] text-gray-400 font-medium mt-1.5 tracking-wide">
        Be respectful · No sharing of personal info
      </p>
    </div>
  );
}
