import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useEvents } from '../hooks/useEvents';
import { useEventChat } from '../hooks/useEventChat';
import GroupChatHeader from '../components/chat/GroupChatHeader';
import GroupMessageBubble, { DateDivider, SystemMessage } from '../components/chat/GroupMessageBubble';
import GroupChatInput from '../components/chat/GroupChatInput';
import MembersPanel from '../components/chat/MembersPanel';
import GroupTypingIndicator from '../components/chat/GroupTypingIndicator';

export default function EventGroupChat() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { events } = useEvents();

  // Find the event the user navigated to
  const event = events.find((ev) => ev.id === eventId) ?? null;

  // Redirect gracefully if not found
  useEffect(() => {
    if (events.length > 0 && !event) {
      navigate('/events', { replace: true });
    }
  }, [event, events, navigate]);

  const { messages, sendMessage, members, onlineCount, typingUsers } =
    useEventChat(eventId);

  const [showMembers, setShowMembers] = useState(false);
  const bottomRef = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typingUsers]);

  const handleSend = useCallback(
    (text) => sendMessage(text),
    [sendMessage]
  );

  if (!event && events.length === 0) {
    // Loading state
    return (
      <div className="h-screen bg-[#F6F5F2] flex items-center justify-center">
        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest animate-pulse">
          Loading…
        </p>
      </div>
    );
  }

  return (
    <div className="h-screen bg-[#F6F5F2] flex flex-col overflow-hidden">
      {/* Header */}
      <GroupChatHeader
        event={event}
        onlineCount={onlineCount}
        onMembersToggle={() => setShowMembers((v) => !v)}
      />

      {/* Main layout: messages + optional members sidebar on desktop */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* ── Message Feed ─────────────────────────────────────── */}
        <div
          className="flex-1 flex flex-col overflow-hidden"
          style={{ transition: 'margin-right 200ms ease' }}
        >
          {/* Messages scrollable area */}
          <div
            className="flex-1 overflow-y-auto px-4 md:px-8 lg:px-12 py-4 flex flex-col gap-0 scroll-smooth"
            id="message-feed"
            aria-label="Chat messages"
            role="log"
          >
            {messages.map((msg, idx) => {
              if (msg.type === 'date') {
                return <DateDivider key={msg.id} label={msg.label} />;
              }
              if (msg.type === 'system') {
                return <SystemMessage key={msg.id} text={msg.text} />;
              }

              // Check if consecutive messages from same sender
              const prev = messages[idx - 1];
              const isConsecutive =
                prev &&
                prev.type === 'message' &&
                prev.sender?.id === msg.sender?.id &&
                !prev.isMe === !msg.isMe;

              return (
                <GroupMessageBubble
                  key={msg.id}
                  message={msg}
                  showSender={!msg.isMe}
                  isConsecutive={isConsecutive}
                />
              );
            })}

            {/* Typing indicator */}
            {typingUsers.length > 0 && (
              <div className="mt-3">
                <GroupTypingIndicator users={typingUsers} />
              </div>
            )}

            <div ref={bottomRef} className="h-2" />
          </div>

          {/* ── Input Bar ── */}
          <GroupChatInput onSend={handleSend} />
        </div>

        {/* ── Members Panel ─────────────────────────────────────── */}
        <MembersPanel
          members={members}
          isOpen={showMembers}
          onClose={() => setShowMembers(false)}
        />
      </div>
    </div>
  );
}
