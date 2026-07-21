import React, { useState, useRef, useEffect, useCallback } from 'react';
import ChatHeader from './ChatHeader';
import ChatInput from './ChatInput';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import ReportModal from './ReportModal';

// Pre-scripted stranger responses to simulate a real stranger
const STRANGER_RESPONSES = [
  "Hey there! Anyone else excited for the Tech Symposium tomorrow?",
  "Definitely! I heard they're giving away mechanical keyboard switches at the entrance.",
  "No way! I need to get there early then. Which branch are you from?",
  "Can't say yet! Let's keep it anonymous for a bit. It's more fun that way.",
  "Haha fair enough! What are you studying?",
  "Engineering. You?",
  "Same! The campus has been so lively lately.",
  "Yeah I agree! Do you come to these events often?",
];

const getTime = () =>
  new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });

export default function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const [isStrangerTyping, setIsStrangerTyping] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [showRevealModal, setShowRevealModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const responseCursor = useRef(0);
  const bottomRef = useRef(null);
  const strangerTypingTimeout = useRef(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isStrangerTyping]);

  // Simulate connection on mount
  useEffect(() => {
    const t = setTimeout(() => setIsConnected(true), 800);
    return () => clearTimeout(t);
  }, []);

  // Stranger auto-replies after user sends a message
  const triggerStrangerReply = useCallback(() => {
    if (responseCursor.current >= STRANGER_RESPONSES.length) return;

    // Show typing for 1.2 – 2.4s then deliver message
    const delay = 1200 + Math.random() * 1200;

    setIsStrangerTyping(true);
    strangerTypingTimeout.current = setTimeout(() => {
      setIsStrangerTyping(false);
      const text = STRANGER_RESPONSES[responseCursor.current++];
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), text, isMe: false, time: getTime() },
      ]);
    }, delay);
  }, []);

  // First stranger message fires on connection
  useEffect(() => {
    if (!isConnected) return;
    triggerStrangerReply();
    return () => clearTimeout(strangerTypingTimeout.current);
  }, [isConnected, triggerStrangerReply]);

  const handleSend = (text) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), text, isMe: true, time: getTime() },
    ]);
    triggerStrangerReply();
  };

  const handleSkip = () => {
    clearTimeout(strangerTypingTimeout.current);
    setIsStrangerTyping(false);
    setMessages([]);
    responseCursor.current = 0;
    // Small delay then simulate new stranger connecting
    const t = setTimeout(() => {
      triggerStrangerReply();
    }, 600);
    return () => clearTimeout(t);
  };

  return (
    <div className="h-screen bg-[#F6F5F2] flex flex-col overflow-hidden">
      <ChatHeader
        onRevealRequest={() => setShowRevealModal(true)}
        onReport={() => setShowReportModal(true)}
      />

      {/* System Notice Banner */}
      <div className="flex justify-center py-4 shrink-0 px-4">
        <div className="border-2 border-black px-5 py-1.5 bg-[#F6F5F2] shadow-[2px_2px_0_0_rgb(0,0,0)]">
          <span className="text-[10px] font-extrabold tracking-[0.18em] uppercase text-black">
            You are now chatting with a stranger. Be kind.
          </span>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 md:px-8 py-2 flex flex-col gap-5 scroll-smooth">
        {!isConnected && (
          <div className="text-center text-xs font-bold text-gray-400 tracking-widest uppercase mt-8 animate-pulse">
            Connecting to a stranger...
          </div>
        )}

        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} isMe={msg.isMe} />
        ))}

        {isStrangerTyping && (
          <div className="self-start">
            <TypingIndicator />
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <ChatInput onSend={handleSend} onSkip={handleSkip} />

      {/* Report Modal */}
      {showReportModal && (
        <ReportModal onClose={() => setShowReportModal(false)} />
      )}

      {/* Reveal Request Modal */}
      {showRevealModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white border-2 border-black p-8 max-w-sm w-full shadow-[6px_6px_0_0_rgb(0,0,0)]">
            <h2 className="text-lg font-extrabold text-black mb-2">Reveal Identity?</h2>
            <p className="text-xs text-gray-600 font-medium mb-6 leading-relaxed">
              Sending a reveal request will ask the stranger if they'd like to share their identity.
              Both users must agree for identities to be revealed.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowRevealModal(false)}
                className="flex-1 border-2 border-black py-2.5 text-xs font-extrabold tracking-widest uppercase hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowRevealModal(false)}
                className="flex-1 bg-[#FFD500] border-2 border-black py-2.5 text-xs font-extrabold tracking-widest uppercase shadow-[3px_3px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
              >
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
