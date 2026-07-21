import React, { useState } from 'react';

function timeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);
  
  if (diffInSeconds < 60) return 'JUST NOW';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} MINS AGO`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} HRS AGO`;
  return `${Math.floor(diffInSeconds / 86400)} DAYS AGO`;
}

export default function CommentSection({ comments, onAddComment }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAddComment(text.trim());
    setText('');
  };

  return (
    <div className="mt-6 border-t-2 border-black/10 pt-6">
      <h4 className="text-[11px] font-black uppercase tracking-widest text-black mb-4">
        Comments ({comments.length})
      </h4>

      <div className="flex flex-col gap-4 mb-6">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-3">
            <div className="w-8 h-8 rounded-full border-2 border-black bg-[#F6F5F2] flex items-center justify-center text-[10px] font-black shrink-0">
              {comment.author.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-xs font-black uppercase tracking-wide text-black">{comment.author}</span>
                <span className="text-[9px] font-bold text-gray-500">{timeAgo(comment.createdAt)}</span>
              </div>
              <p className="text-sm font-medium text-gray-700 mt-1">{comment.text}</p>
            </div>
          </div>
        ))}
        {comments.length === 0 && (
          <p className="text-sm text-gray-400 font-medium italic">No comments yet. Be the first to start the discussion!</p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-3">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a comment..."
          className="flex-1 border-2 border-black px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FFD500]"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="px-6 py-2 border-2 border-black bg-[#FFD500] text-xs font-black uppercase tracking-widest shadow-[3px_3px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all disabled:opacity-50 disabled:pointer-events-none"
        >
          Post
        </button>
      </form>
    </div>
  );
}
