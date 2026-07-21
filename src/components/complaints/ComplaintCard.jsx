import React, { useState } from 'react';
import { MessageSquare, Heart, Edit2, Trash2, User, Clock, Layers, ChevronDown, ChevronUp } from 'lucide-react';
import CommentSection from './CommentSection';

const STATUS_COLORS = {
  'Open': 'bg-[#CCFF00]',
  'Under Review': 'bg-[#FF6B6B]',
  'Resolved': 'bg-[#4ECDC4]'
};

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase();
}

function timeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);
  
  if (diffInSeconds < 60) return 'JUST NOW';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} HRS AGO`; // Approximating based on reference image showing '2 HRS AGO'
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} HRS AGO`;
  return `${Math.floor(diffInSeconds / 86400)} DAYS AGO`;
}


export default function ComplaintCard({ complaint, onEdit, onDelete, onLike, onComment }) {
  const [expanded, setExpanded] = useState(false);
  const [isLiked, setIsLiked] = useState(false); // Local simulated state for toggle style

  const statusColor = STATUS_COLORS[complaint.status] || 'bg-gray-200';
  const isOwner = complaint.author === 'YOU' || !complaint.anonymous; // Simplification for demo

  const handleLike = () => {
    onLike(complaint.id, isLiked);
    setIsLiked(!isLiked);
  };

  return (
    <article className="border-2 border-black bg-white mb-6 w-full shadow-[4px_4px_0_0_rgb(0,0,0)] flex flex-col">
      <div className="p-5 md:p-6 flex-1 pr-16 relative">
        {/* Top actions - placed absolutely to match design */}
        <div className="absolute top-5 right-5 flex flex-col gap-2 items-end">
           <button 
             onClick={handleLike}
             className="w-10 h-10 border-2 border-black flex items-center justify-center hover:bg-gray-100 transition-colors bg-white focus:outline-none shadow-[2px_2px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
           >
             <Heart className={`w-5 h-5 ${isLiked ? 'fill-black text-black' : 'text-black'}`} strokeWidth={2.5} />
           </button>
           
           {isOwner && expanded && (
             <>
               <button 
                onClick={() => onEdit(complaint)}
                className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-black hover:bg-gray-100 mt-4 rounded transition-colors"
                title="Edit"
               >
                 <Edit2 className="w-4 h-4" strokeWidth={2.5} />
               </button>
               <button 
                onClick={() => onDelete(complaint)}
                className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                title="Delete"
               >
                 <Trash2 className="w-4 h-4" strokeWidth={2.5} />
               </button>
             </>
           )}
        </div>

        {/* Title */}
        <h2 className="text-xl md:text-2xl font-black text-black leading-tight tracking-tight pr-12 mb-3">
          {complaint.title}
        </h2>

        {/* Meta Info row 1 */}
        <div className="flex flex-wrap items-center gap-4 text-[10px] font-black uppercase tracking-widest text-gray-500 mb-4">
          <div className="flex items-center gap-1.5">
            <User className="w-3.5 h-3.5" strokeWidth={2.5} />
            <span>{complaint.author}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" strokeWidth={2.5} />
            <span>{complaint.category}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" strokeWidth={2.5} />
            <span>{timeAgo(complaint.createdAt)}</span>
          </div>
        </div>

        {/* Badges row */}
        <div className="flex items-center gap-3 mb-6">
          <div className="inline-flex items-center gap-1.5 border-2 border-black px-3 py-1 bg-white rounded-full">
            <span className={`w-2.5 h-2.5 rounded-full border border-black ${statusColor}`}></span>
            <span className="text-[11px] font-black">{complaint.status}</span>
          </div>
          <button 
            onClick={() => setExpanded(true)}
            className="flex items-center gap-1.5 border-2 border-black bg-white px-3 py-1 font-black text-[11px] hover:bg-gray-50 transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" strokeWidth={2.5} />
            Comment
          </button>
        </div>

        {/* The description preview (if not expanded) */}
        {!expanded && complaint.description && (
          <p className="text-sm font-medium text-gray-600 line-clamp-2 mt-4 max-w-4xl">
            {complaint.description}
          </p>
        )}

        {/* Expanded content */}
        {expanded && (
          <>
            <div className="mt-4 max-w-4xl">
              <p className="text-sm font-medium text-gray-800 leading-relaxed whitespace-pre-wrap">
                {complaint.description}
              </p>
            </div>
            
            <div className="flex flex-wrap items-center gap-6 mt-6 text-[10px] font-black uppercase tracking-widest text-gray-500">
               <div className="flex items-center gap-1.5">
                 <Layers className="w-3.5 h-3.5" strokeWidth={2.5} />
                 <span>CATEGORY: {complaint.category.toUpperCase()}</span>
               </div>
               <div className="flex items-center gap-1.5">
                 <Clock className="w-3.5 h-3.5" strokeWidth={2.5} />
                 <span>DATE: {formatDate(complaint.createdAt)}</span>
               </div>
            </div>

            <CommentSection 
              comments={complaint.comments} 
              onAddComment={(text) => onComment(complaint.id, text)} 
            />
          </>
        )}
      </div>

      {/* Footer bar */}
      <div className="h-12 border-t-2 border-black px-5 flex items-center justify-between shrink-0 bg-white">
        <button 
          onClick={() => setExpanded(!expanded)}
          className="text-[11px] font-black uppercase tracking-widest text-black flex items-center gap-1 hover:opacity-70 transition-opacity focus:outline-none"
        >
          {expanded ? 'HIDE DETAILS' : 'VIEW DETAILS'}
          {expanded ? (
            <ChevronUp className="w-3.5 h-3.5" strokeWidth={3} />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" strokeWidth={3} />
          )}
        </button>
        <span className="text-[10px] font-bold text-gray-400">
          {complaint.comments.length} Comments
        </span>
      </div>
    </article>
  );
}
