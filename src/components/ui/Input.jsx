import React from 'react';

export default function Input({ label, type = "text", placeholder, ...props }) {
  return (
    <div className="flex flex-col space-y-2">
      <label className="text-[10px] font-bold tracking-widest text-[#6B7280] uppercase">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full px-4 py-3 text-sm font-medium text-black border-2 border-black rounded-none focus:outline-none placeholder-gray-400"
        {...props}
      />
    </div>
  );
}
