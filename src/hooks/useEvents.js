import { useState, useCallback } from 'react';

// ---------------------------------------------------------------------------
// Seed data – mirrors reference screenshots
// ---------------------------------------------------------------------------
const SEED_EVENTS = [
  {
    id: '1',
    name: 'AI Workshop 2026',
    description:
      'Join us for a hands-on session exploring the future of artificial intelligence in design.',
    venue: 'Main Auditorium, Building C',
    date: '2026-10-15',
    time: '14:00',
    category: 'Workshop',
    bannerColor: '#FFD500',
    bannerTextColor: '#000000',
    attendees: 247,
    isTrending: true,
    isFeatured: true,
    anonymousChat: true,
    createdAt: new Date('2026-10-10').toISOString(),
  },
  {
    id: '2',
    name: 'Sunset Acoustic Jam',
    description: 'An open-mic evening under the stars with live acoustic performances.',
    venue: 'Quad Lawn',
    date: '2026-10-15',
    time: '17:30',
    category: 'Music',
    bannerColor: '#FFFFFF',
    bannerTextColor: '#000000',
    attendees: 124,
    isTrending: false,
    isFeatured: false,
    anonymousChat: false,
    createdAt: new Date('2026-10-08').toISOString(),
  },
  {
    id: '3',
    name: 'Intramural Finals',
    description: 'The final match of the intramural football tournament. Come support your team!',
    venue: 'Main Gym',
    date: '2026-10-16',
    time: '19:00',
    category: 'Sports',
    bannerColor: '#90EE90',
    bannerTextColor: '#000000',
    attendees: 89,
    isTrending: false,
    isFeatured: false,
    anonymousChat: false,
    createdAt: new Date('2026-10-09').toISOString(),
  },
  {
    id: '4',
    name: 'Code in the Dark',
    description:
      'A hackathon-style coding challenge where you write code without a preview. Best CSS wins.',
    venue: 'CS Lab 304',
    date: '2026-10-18',
    time: '21:00',
    category: 'Hackathon',
    bannerColor: '#CCFF00',
    bannerTextColor: '#000000',
    attendees: 210,
    isTrending: false,
    isFeatured: false,
    anonymousChat: true,
    createdAt: new Date('2026-10-11').toISOString(),
  },
];

// ---------------------------------------------------------------------------
// Generate a unique id
// ---------------------------------------------------------------------------
const uid = () => `evt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------
export function useEvents() {
  const [events, setEvents] = useState(SEED_EVENTS);

  const createEvent = useCallback((data) => {
    const newEvent = {
      ...data,
      id: uid(),
      attendees: 0,
      isTrending: false,
      isFeatured: false,
      createdAt: new Date().toISOString(),
    };
    setEvents((prev) => [newEvent, ...prev]);
    return newEvent;
  }, []);

  const updateEvent = useCallback((id, patch) => {
    setEvents((prev) =>
      prev.map((ev) => (ev.id === id ? { ...ev, ...patch } : ev))
    );
  }, []);

  const deleteEvent = useCallback((id) => {
    setEvents((prev) => prev.filter((ev) => ev.id !== id));
  }, []);

  const getFeaturedEvent = useCallback(
    () => events.find((ev) => ev.isFeatured) ?? events[0] ?? null,
    [events]
  );

  return { events, createEvent, updateEvent, deleteEvent, getFeaturedEvent };
}
