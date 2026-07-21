import React from 'react';
import { Filter } from 'lucide-react';

const CATEGORIES = ['All', 'Technical', 'Course Issue', 'Facilities', 'Other'];
const STATUSES = ['All', 'Open', 'Under Review', 'Resolved'];

export default function ComplaintFilterBar({ categoryFilter, setCategoryFilter, statusFilter, setStatusFilter }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const menuRef = React.useRef(null);

  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 border-2 border-black bg-white text-[11px] font-black uppercase tracking-widest shadow-[3px_3px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
      >
        FILTER BY
        <Filter className="w-3.5 h-3.5" strokeWidth={2.5} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white border-2 border-black shadow-[4px_4px_0_0_rgb(0,0,0)] z-10">
          <div className="p-3">
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Status</p>
            <div className="flex flex-col gap-1 mb-4">
              {STATUSES.map(s => (
                <button
                  key={s}
                  onClick={() => { setStatusFilter(s); setIsOpen(false); }}
                  className={`text-left px-2 py-1 text-[11px] font-bold uppercase transition-colors ${statusFilter === s ? 'bg-[#FFD500] border-2 border-black shadow-[2px_2px_0_0_rgb(0,0,0)]' : 'hover:bg-gray-100'}`}
                >
                  {s}
                </button>
              ))}
            </div>
            
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Category</p>
            <div className="flex flex-col gap-1">
              {CATEGORIES.map(c => (
                <button
                  key={c}
                  onClick={() => { setCategoryFilter(c); setIsOpen(false); }}
                  className={`text-left px-2 py-1 text-[11px] font-bold uppercase transition-colors ${categoryFilter === c ? 'bg-[#FFD500] border-2 border-black shadow-[2px_2px_0_0_rgb(0,0,0)]' : 'hover:bg-gray-100'}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
