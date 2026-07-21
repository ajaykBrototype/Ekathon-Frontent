import React, { useState, useRef } from 'react';
import { FileUp, X } from 'lucide-react';

const REPORT_REASONS = [
  'Harassment or bullying',
  'Inappropriate content',
  'Spam or advertising',
  'Hate speech',
  'Identity reveal attempt',
];

export default function ReportModal({ onClose }) {
  const [selectedReason, setSelectedReason] = useState(REPORT_REASONS[0]);
  const [comments, setComments] = useState('');
  const [file, setFile] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef(null);

  const handleFileDrop = (e) => {
    e.preventDefault();
    const dropped = e.dataTransfer?.files?.[0] || e.target.files?.[0];
    if (dropped) setFile(dropped);
  };

  const handleSubmit = () => {
    // In production this would POST to an API endpoint
    setSubmitted(true);
    setTimeout(onClose, 2000);
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
        <div className="bg-white border-2 border-black p-10 max-w-sm w-full shadow-[6px_6px_0_0_rgb(0,0,0)] flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-[#FFD500] border-2 border-black flex items-center justify-center mb-4 shadow-[3px_3px_0_0_rgb(0,0,0)]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-6 h-6 text-black">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h2 className="text-base font-extrabold text-black tracking-tight mb-2">Report Submitted</h2>
          <p className="text-xs text-gray-600 font-medium leading-relaxed">
            Our moderation team will review this conversation shortly. Thank you for keeping Campus Connect safe.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white border-2 border-black w-full max-w-[520px] shadow-[8px_8px_0_0_rgb(0,0,0)] flex flex-col max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b-2 border-black shrink-0">
          <h2 className="text-sm font-extrabold tracking-widest uppercase text-black">
            Report Stranger
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black transition-colors focus:outline-none"
            aria-label="Close"
          >
            <X strokeWidth={2.5} className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 pt-5 pb-0 flex flex-col gap-6">
          {/* Instruction */}
          <p className="text-xs text-gray-700 font-medium leading-relaxed">
            Please select a reason for reporting this conversation. Our moderation team will review it shortly.
          </p>

          {/* Reason selection */}
          <div className="flex flex-col gap-3">
            {REPORT_REASONS.map((reason) => (
              <label
                key={reason}
                className="flex items-center space-x-3 cursor-pointer group"
              >
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                    selectedReason === reason
                      ? 'border-black bg-[#1a1a2e]'
                      : 'border-gray-400 group-hover:border-black'
                  }`}
                  onClick={() => setSelectedReason(reason)}
                >
                  {selectedReason === reason && (
                    <div className="w-2 h-2 rounded-full bg-white" />
                  )}
                </div>
                <span
                  className="text-sm font-medium text-black"
                  onClick={() => setSelectedReason(reason)}
                >
                  {reason}
                </span>
              </label>
            ))}
          </div>

          {/* Additional Comments */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-extrabold tracking-widest text-black uppercase">
              Additional Comments
            </label>
            <textarea
              rows={4}
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Provide more details..."
              className="w-full px-4 py-3 text-sm font-medium text-black border border-gray-300 focus:border-black focus:outline-none placeholder-gray-400 resize-none bg-[#f9f9f9]"
            />
          </div>

          {/* Upload Evidence */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-extrabold tracking-widest text-black uppercase">
              Upload Evidence
            </label>
            <div
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleFileDrop}
              className="border-2 border-dashed border-black px-4 py-7 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors"
            >
              {file ? (
                <>
                  <FileUp strokeWidth={1.5} className="w-8 h-8 text-green-600 mb-2" />
                  <p className="text-xs font-bold text-green-700 truncate max-w-full px-2">{file.name}</p>
                </>
              ) : (
                <>
                  <FileUp strokeWidth={1.5} className="w-8 h-8 text-gray-400 mb-2" />
                  <p className="text-xs font-bold text-black">Click to upload screenshots</p>
                </>
              )}
            </div>
            <p className="text-[10px] text-gray-500 font-medium">
              Max file size: 5MB. Supported formats: JPG, PNG.
            </p>
            <input
              ref={fileRef}
              type="file"
              accept=".jpg,.jpeg,.png"
              className="hidden"
              onChange={handleFileDrop}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-5 border-t-2 border-black flex justify-end gap-3 shrink-0 mt-6">
          <button
            onClick={onClose}
            className="border-2 border-black px-6 py-2.5 text-xs font-extrabold tracking-widest uppercase hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="bg-[#FFD500] border-2 border-black px-6 py-2.5 text-xs font-extrabold tracking-widest uppercase shadow-[3px_3px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
          >
            Submit Report
          </button>
        </div>
      </div>
    </div>
  );
}
