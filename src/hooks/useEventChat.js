import { useState, useCallback, useRef, useEffect } from 'react';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------
const ME = { id: 'me', name: 'You', initials: 'YO', color: '#FFD500', textColor: '#000' };

const BOT_MEMBERS = [
  { id: 'b1', name: 'Alex Kumar',   initials: 'AK', color: '#FF6B6B', textColor: '#fff' },
  { id: 'b2', name: 'Maya Patel',   initials: 'MP', color: '#4ECDC4', textColor: '#000' },
  { id: 'b3', name: 'Rohan Singh',  initials: 'RS', color: '#CCFF00', textColor: '#000' },
  { id: 'b4', name: 'Sara Lee',     initials: 'SL', color: '#A78BFA', textColor: '#fff' },
  { id: 'b5', name: 'Dev Nair',     initials: 'DN', color: '#FB923C', textColor: '#fff' },
];

const BOT_OPENERS = [
  "Hey everyone! Super pumped for this event 🙌",
  "Can't believe how many people are joining, this is going to be epic!",
  "Anyone else already at the venue? I snagged a front-row spot 🎉",
  "This event is going to be lit. Who's in the group coming together?",
  "Just saw the schedule drop — the lineup looks incredible this year.",
];

const BOT_REPLIES = [
  "Same here! I've been looking forward to this all week.",
  "Absolutely 🔥 see you all there!",
  "Just confirmed my attendance. Who else is in?",
  "Anyone need help with directions? I can share the route.",
  "This is gonna be better than last year for sure!",
  "You guys need to get there early, the queues get crazy.",
  "I'll bring snacks 😄 what does everyone want?",
  "Made a group to carpool there — anyone interested DM me.",
  "The speaker lineup dropped and it looks fire 💪",
  "Let's meet at the entrance at 6 PM sharp?",
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const uid = () => `msg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

const getTime = () =>
  new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

const todayKey = () => new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

const randomBot = () => BOT_MEMBERS[Math.floor(Math.random() * BOT_MEMBERS.length)];

const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Session-based message store (survives hot-reloads, resets on tab close)
const loadMessages = (eventId) => {
  try {
    const raw = sessionStorage.getItem(`chat_${eventId}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const saveMessages = (eventId, messages) => {
  try {
    sessionStorage.setItem(`chat_${eventId}`, JSON.stringify(messages));
  } catch {
    // quota exceeded – ignore
  }
};

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------
export function useEventChat(eventId) {
  const buildInitialMessages = useCallback(() => {
    const dateLabel = todayKey();
    return [
      { id: uid(), type: 'date', label: dateLabel },
      {
        id: uid(),
        type: 'system',
        text: 'Welcome to the event chat! Be respectful and have fun 🎉',
        time: getTime(),
      },
      // Seed opener from a random bot
      {
        id: uid(),
        type: 'message',
        sender: BOT_MEMBERS[0],
        text: BOT_OPENERS[0],
        time: getTime(),
        isMe: false,
      },
      {
        id: uid(),
        type: 'message',
        sender: BOT_MEMBERS[1],
        text: BOT_OPENERS[1],
        time: getTime(),
        isMe: false,
      },
    ];
  }, []);

  const [messages, setMessages] = useState(() => {
    const persisted = loadMessages(eventId);
    return persisted ?? buildInitialMessages();
  });

  const [typingUsers, setTypingUsers] = useState([]);
  const typingTimers = useRef({});
  const replyQueue = useRef([]);

  // Persist on every change
  useEffect(() => {
    saveMessages(eventId, messages);
  }, [eventId, messages]);

  // ── Bot reply logic ──────────────────────────────────────────────────────
  const scheduleReply = useCallback(() => {
    // 1–2 bots may reply; stagger their responses
    const count = Math.random() < 0.4 ? 2 : 1;
    for (let i = 0; i < count; i++) {
      const bot = randomBot();
      const text = pickRandom(BOT_REPLIES);
      const typingDelay = 800 + i * 600 + Math.random() * 800;
      const replyDelay = typingDelay + 1200 + Math.random() * 800;

      // Show typing
      const tId = setTimeout(() => {
        setTypingUsers((prev) =>
          prev.find((u) => u.id === bot.id) ? prev : [...prev, bot]
        );
      }, typingDelay);

      // Deliver message
      const mId = setTimeout(() => {
        setTypingUsers((prev) => prev.filter((u) => u.id !== bot.id));
        setMessages((prev) => [
          ...prev,
          { id: uid(), type: 'message', sender: bot, text, time: getTime(), isMe: false },
        ]);
      }, replyDelay);

      replyQueue.current.push(tId, mId);
    }
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      replyQueue.current.forEach(clearTimeout);
      Object.values(typingTimers.current).forEach(clearTimeout);
    };
  }, []);

  // ── Public API ───────────────────────────────────────────────────────────
  const sendMessage = useCallback(
    (text) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      setMessages((prev) => [
        ...prev,
        { id: uid(), type: 'message', sender: ME, text: trimmed, time: getTime(), isMe: true },
      ]);
      scheduleReply();
    },
    [scheduleReply]
  );

  const members = [ME, ...BOT_MEMBERS];
  const onlineCount = BOT_MEMBERS.length + 1; // all "online" in demo

  return { messages, sendMessage, members, onlineCount, typingUsers, me: ME };
}
