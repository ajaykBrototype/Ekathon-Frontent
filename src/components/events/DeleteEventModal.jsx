import React, { useEffect, useRef } from 'react';
import { AlertTriangle } from 'lucide-react';

export default function DeleteEventModal({ event, onClose, onConfirm }) {
  const cancelRef = useRef(null);
  const overlayRef = useRef(null);

  // Focus cancel on open for accessibility
  useEffect(() => { cancelRef.current?.focus(); }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const handleOverlay = (e) => { if (e.target === overlayRef.current) onClose(); };

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlay}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="delete-dialog-title"
      aria-describedby="delete-dialog-desc"
    >
      <div className="w-full max-w-md mx-4 bg-white border-2 border-black shadow-[6px_6px_0_0_rgb(0,0,0)]">
        {/* Header */}
        <div className="flex items-center gap-3 px-6 py-4 border-b-2 border-black">
          <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0" strokeWidth={2.5} />
          <h2
            id="delete-dialog-title"
            className="text-sm font-black uppercase tracking-widest text-black"
          >
            Delete Event?
          </h2>
        </div>

        {/* Body */}
        <div className="px-6 py-5">
          <p id="delete-dialog-desc" className="text-sm text-gray-700 leading-relaxed">
            Are you sure you want to delete{' '}
            <span className="font-black text-black">"{event?.name}"</span>? This action is
            permanent and will remove all associated chat history and registrations.{' '}
            <span className="font-bold text-red-600">This cannot be undone.</span>
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center gap-3 px-6 pb-5">
          <button
            ref={cancelRef}
            type="button"
            onClick={onClose}
            className="flex-1 px-5 py-2.5 border-2 border-black bg-white text-xs font-black uppercase tracking-widest hover:bg-gray-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => { onConfirm(event.id); onClose(); }}
            className="flex-1 px-5 py-2.5 border-2 border-red-600 bg-red-600 text-white text-xs font-black uppercase tracking-widest shadow-[3px_3px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
          >
            Yes, Delete Event
          </button>
        </div>
      </div>
    </div>
  );
}
