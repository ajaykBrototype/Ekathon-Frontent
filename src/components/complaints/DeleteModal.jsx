import React from 'react';
import { X } from 'lucide-react';

export default function DeleteModal({ onClose, onConfirm }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div 
        className="bg-[#F6F5F2] border-[3px] border-black max-w-md w-full shadow-[8px_8px_0_0_rgb(0,0,0)] flex flex-col relative"
        role="dialog" 
        aria-modal="true"
        aria-labelledby="delete-title"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center hover:bg-black hover:text-white transition-colors focus:outline-none z-10"
          aria-label="Close modal"
        >
          <X strokeWidth={2.5} className="w-5 h-5" />
        </button>

        <div className="p-8 pb-10 flex flex-col gap-6">
          <h2 id="delete-title" className="text-xl md:text-2xl font-black text-black uppercase tracking-tight mb-2 pr-8">
            DELETE COMPLAINT?
          </h2>

          <p className="text-sm font-medium text-black leading-relaxed">
            Are you sure you want to delete this complaint? This action is permanent and cannot be undone.
          </p>

          <div className="w-full h-0.5 bg-black my-4" />

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mt-2">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-8 py-3 border-2 border-black bg-white text-[11px] font-black uppercase tracking-widest hover:bg-gray-100 transition-colors focus:outline-none"
            >
              CANCEL
            </button>
            <button
              onClick={onConfirm}
              className="w-full sm:w-auto px-6 py-3 border-2 border-black bg-[#FFD500] text-[11px] font-black text-black uppercase tracking-widest shadow-[4px_4px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
            >
              YES, DELETE COMPLAINT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
