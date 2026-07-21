import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const CATEGORIES = ['Technical', 'Course Issue', 'Facilities', 'Other'];

export default function ComplaintFormModal({ mode, complaint, onClose, onSave }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [anonymous, setAnonymous] = useState(false);

  const isEdit = mode === 'edit';

  useEffect(() => {
    if (isEdit && complaint) {
      setTitle(complaint.title || '');
      setDescription(complaint.description || '');
      setCategory(complaint.category || CATEGORIES[0]);
      setAnonymous(complaint.anonymous || false);
    } else {
      setTitle('');
      setDescription('');
      setCategory(CATEGORIES[0]);
      setAnonymous(false);
    }
  }, [mode, complaint, isEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    onSave({ title: title.trim(), description: description.trim(), category, anonymous });
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div 
        className="bg-[#F6F5F2] border-[3px] border-black max-w-lg w-full shadow-[8px_8px_0_0_rgb(0,0,0)] flex flex-col relative"
        role="dialog" 
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center hover:bg-black hover:text-white transition-colors focus:outline-none z-10"
          aria-label="Close modal"
        >
          <X strokeWidth={2.5} className="w-5 h-5" />
        </button>

        <form onSubmit={handleSubmit} className="p-8 pb-10 flex flex-col gap-6">
          <h2 id="modal-title" className="text-xl md:text-2xl font-black text-black uppercase tracking-tight mb-2 pr-8">
            {isEdit ? 'EDIT COMPLAINT' : 'SUBMIT NEW COMPLAINT'}
          </h2>

          <div className="flex flex-col gap-2">
            <label htmlFor="comp-title" className="text-[10px] font-black uppercase tracking-widest text-black">
              COMPLAINT TITLE
            </label>
            <input
              id="comp-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="e.g., WiFi dropping in Building C"
              className="border-2 border-black bg-white px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FFD500]"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="comp-desc" className="text-[10px] font-black uppercase tracking-widest text-black">
              DESCRIPTION
            </label>
            <textarea
              id="comp-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={4}
              placeholder="Describe your issue or suggestion in detail..."
              className="border-2 border-black bg-white px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FFD500] resize-y"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-end">
            <div className="flex flex-col gap-2 flex-1 w-full">
              <label htmlFor="comp-cat" className="text-[10px] font-black uppercase tracking-widest text-black">
                CATEGORY
              </label>
              <select
                id="comp-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border-2 border-black bg-white px-4 py-3 text-sm font-bold text-black appearance-none focus:outline-none focus:ring-2 focus:ring-[#FFD500] cursor-pointer"
              >
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <label className="flex-1 border-2 border-black bg-white flex items-center gap-3 px-4 py-3 cursor-pointer select-none">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(e) => setAnonymous(e.target.checked)}
                  className="peer appearance-none w-5 h-5 border-2 border-black checked:bg-[#3B82F6] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FFD500] focus:ring-offset-1"
                />
                <svg className="absolute w-3 h-3 text-white left-1 pointer-events-none opacity-0 peer-checked:opacity-100" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 5L4.5 8.5L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-black">
                SUBMIT<br/>ANONYMOUSLY
              </span>
            </label>
          </div>

          <div className="w-full h-0.5 bg-black my-2" />

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mt-2">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-8 py-3 border-2 border-black bg-white text-[11px] font-black uppercase tracking-widest hover:bg-gray-100 transition-colors focus:outline-none"
            >
              CANCEL
            </button>
            <button
              type="submit"
              disabled={!title.trim() || !description.trim()}
              className="w-full sm:w-auto px-8 py-3 border-2 border-black bg-[#FFD500] text-[11px] font-black text-black uppercase tracking-widest shadow-[4px_4px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
            >
              {isEdit ? 'SAVE CHANGES' : 'SUBMIT COMPLAINT'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
