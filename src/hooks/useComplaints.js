import { useState, useEffect, useCallback } from 'react';

const SEED_COMPLAINTS = [
  {
    id: 'c1',
    title: 'WiFi consistently dropping in Building C',
    description: 'The WiFi in Engineering Building C has been extremely unstable. It disconnects every 15 minutes, making it impossible to attend online lectures or submit assignments on time.',
    category: 'Technical',
    status: 'Open',
    anonymous: true,
    author: 'ANONYMOUS STUDENT',
    createdAt: new Date(Date.now() - 2 * 3600000).toISOString(), // 2 hours ago
    likes: 12,
    comments: [
      { id: 'cm1', author: 'Mark', text: 'Same issue on the 2nd floor.', createdAt: new Date(Date.now() - 3600000).toISOString() },
      { id: 'cm2', author: 'Jane', text: 'I submitted a ticket to IT yesterday about this.', createdAt: new Date(Date.now() - 2400000).toISOString() },
      { id: 'cm3', author: 'IT Support', text: 'We are looking into this network switch issue.', createdAt: new Date(Date.now() - 1200000).toISOString() }
    ],
  },
  {
    id: 'c2',
    title: 'BootCamp Project Submission Portal is down',
    description: 'When trying to submit the final project for the Web Dev bootcamp, the portal throws a 500 Internal Server Error. The deadline is tonight.',
    category: 'Course Issue',
    status: 'Resolved',
    anonymous: false,
    author: 'JOHN DOE',
    createdAt: new Date(Date.now() - 24 * 3600000).toISOString(), // 1 day ago
    likes: 45,
    comments: [
      { id: 'cm4', author: 'Instructor', text: 'Thanks for reporting. Our backend team is on it.', createdAt: new Date(Date.now() - 23 * 3600000).toISOString() },
      { id: 'cm5', author: 'Instructor', text: 'This has been fixed. Deadline extended by 24h.', createdAt: new Date(Date.now() - 20 * 3600000).toISOString() }
    ],
  },
  {
    id: 'c3',
    title: 'Need more vegan options in North Dining Hall',
    description: 'Currently there is only one vegan option per day at North Dining Hall, and it often runs out by 1 PM. Can we get more variety and quantity?',
    category: 'Facilities',
    status: 'Under Review',
    anonymous: false,
    author: 'SARAH SMITH',
    createdAt: new Date(Date.now() - 3 * 24 * 3600000).toISOString(), // 3 days ago
    likes: 89,
    comments: [],
  },
];

const uid = () => `cmp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

export function useComplaints() {
  const [complaints, setComplaints] = useState(() => {
    try {
      const saved = localStorage.getItem('ekathon_complaints');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore
    }
    return SEED_COMPLAINTS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('ekathon_complaints', JSON.stringify(complaints));
    } catch {
      // ignore
    }
  }, [complaints]);

  const addComplaint = useCallback((data) => {
    const newComplaint = {
      ...data,
      id: uid(),
      status: 'Open',
      author: data.anonymous ? 'ANONYMOUS STUDENT' : 'YOU',
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: [],
    };
    setComplaints((prev) => [newComplaint, ...prev]);
  }, []);

  const updateComplaint = useCallback((id, patch) => {
    setComplaints((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...patch } : c))
    );
  }, []);

  const deleteComplaint = useCallback((id) => {
    setComplaints((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const toggleLike = useCallback((id, isLiked) => {
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          return { ...c, likes: isLiked ? Math.max(0, c.likes - 1) : c.likes + 1 };
        }
        return c;
      })
    );
  }, []);

  const addComment = useCallback((complaintId, text) => {
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id === complaintId) {
          return {
            ...c,
            comments: [
              ...c.comments,
              {
                id: uid(),
                author: 'YOU',
                text,
                createdAt: new Date().toISOString(),
              },
            ],
          };
        }
        return c;
      })
    );
  }, []);

  return {
    complaints,
    addComplaint,
    updateComplaint,
    deleteComplaint,
    toggleLike,
    addComment,
  };
}
