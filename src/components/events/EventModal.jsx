import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X, CalendarDays, MapPin, Image as ImageIcon, Clock } from 'lucide-react';

// ---------------------------------------------------------------------------
// Toggle
// ---------------------------------------------------------------------------
function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-7 w-14 flex-shrink-0 cursor-pointer border-2 border-black transition-colors
        focus:outline-none focus-visible:ring-2 focus-visible:ring-black
        ${checked ? 'bg-black' : 'bg-white'}`}
    >
      <span
        className={`inline-block h-5 w-5 transform bg-[#FFD500] border-2 border-black transition-transform duration-200
          ${checked ? 'translate-x-7' : 'translate-x-0'}`}
      />
    </button>
  );
}

// ---------------------------------------------------------------------------
// Banner preview strip
// ---------------------------------------------------------------------------
const BANNER_COLORS = [
  { color: '#FFD500', label: 'Yellow' },
  { color: '#CCFF00', label: 'Lime' },
  { color: '#FF6B6B', label: 'Coral' },
  { color: '#4ECDC4', label: 'Teal' },
  { color: '#1a1a1a', label: 'Dark' },
  { color: '#FFFFFF', label: 'White' },
];

function BannerPicker({ selectedColor, onSelect, customImage, onImageChange }) {
  const fileRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert('Image must be smaller than 5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => onImageChange(ev.target.result);
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {BANNER_COLORS.map(({ color, label }) => (
          <button
            key={color}
            type="button"
            title={label}
            onClick={() => onSelect(color)}
            className={`w-14 h-10 border-2 transition-all
              ${selectedColor === color && !customImage
                ? 'border-black shadow-[3px_3px_0_0_rgb(0,0,0)] scale-105'
                : 'border-gray-300 hover:border-black'}`}
            style={{ backgroundColor: color }}
            aria-label={`Select ${label} banner`}
          />
        ))}

        {/* Upload slot */}
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className={`w-14 h-10 border-2 border-dashed flex flex-col items-center justify-center gap-0.5 transition-all
            ${customImage ? 'border-black bg-black' : 'border-gray-400 hover:border-black bg-gray-50'}`}
          aria-label="Upload custom banner image"
        >
          {customImage ? (
            <img src={customImage} alt="Banner preview" className="w-full h-full object-cover" />
          ) : (
            <>
              <ImageIcon className="w-3.5 h-3.5 text-gray-500" />
              <span className="text-[9px] font-bold text-gray-500 uppercase">Upload</span>
            </>
          )}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFile}
        />
      </div>

      {/* Live preview */}
      <div
        className="mt-3 h-20 w-full border-2 border-black flex items-center justify-center"
        style={{
          background: customImage ? `url(${customImage}) center/cover no-repeat` : selectedColor,
        }}
      >
        {!customImage && (
          <span
            className="text-xs font-black uppercase tracking-widest opacity-40"
            style={{ color: selectedColor === '#1a1a1a' ? '#fff' : '#000' }}
          >
            Banner Preview
          </span>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Field wrapper
// ---------------------------------------------------------------------------
function Field({ label, error, children, required }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-black uppercase tracking-wider text-black">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <span className="text-[11px] font-bold text-red-600">{error}</span>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Shared input class
// ---------------------------------------------------------------------------
const inputCls =
  'w-full border-2 border-black bg-white px-3 py-2.5 text-sm font-medium text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FFD500] focus:ring-offset-0 transition-shadow';

// ---------------------------------------------------------------------------
// Form defaults
// ---------------------------------------------------------------------------
const EMPTY_FORM = {
  name: '',
  description: '',
  venue: '',
  date: '',
  time: '',
  category: 'General',
  bannerColor: '#FFD500',
  bannerImage: '',
  anonymousChat: false,
};

const CATEGORIES = ['Workshop', 'Music', 'Sports', 'Hackathon', 'Cultural', 'Academic', 'Social', 'General'];

// ---------------------------------------------------------------------------
// Main EventModal
// ---------------------------------------------------------------------------
export default function EventModal({ mode, event, onClose, onSave }) {
  const isEdit = mode === 'edit';
  const overlayRef = useRef(null);

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  // Populate form in edit mode
  useEffect(() => {
    if (isEdit && event) {
      setForm({
        name: event.name ?? '',
        description: event.description ?? '',
        venue: event.venue ?? '',
        date: event.date ?? '',
        time: event.time ?? '',
        category: event.category ?? 'General',
        bannerColor: event.bannerColor ?? '#FFD500',
        bannerImage: event.bannerImage ?? '',
        anonymousChat: event.anonymousChat ?? false,
      });
    } else {
      setForm({ ...EMPTY_FORM });
    }
    setErrors({});
  }, [isEdit, event]);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const set = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors((prev) => { const n = { ...prev }; delete n[key]; return n; });
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Event name is required.';
    if (!form.venue.trim()) errs.venue = 'Venue is required.';
    if (!form.date) errs.date = 'Date is required.';
    if (!form.time) errs.time = 'Time is required.';
    if (form.description.length > 500) errs.description = 'Max 500 characters.';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSave({ ...form, bannerImage: form.bannerImage || null });
  };

  const handleOverlayClick = useCallback((e) => {
    if (e.target === overlayRef.current) onClose();
  }, [onClose]);

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={isEdit ? 'Edit Event Dialog' : 'Create New Event Dialog'}
    >
      <div className="relative w-full max-w-lg mx-4 bg-[#F6F5F2] border-2 border-black shadow-[8px_8px_0_0_rgb(0,0,0)] flex flex-col max-h-[92vh]">

        {/* ── Header ── */}
        <div className="flex items-center gap-3 px-6 py-4 border-b-2 border-black bg-white flex-shrink-0">
          <div className="w-9 h-9 border-2 border-black bg-[#FFD500] flex items-center justify-center shadow-[2px_2px_0_0_rgb(0,0,0)]">
            <CalendarDays className="w-4 h-4 text-black" strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="text-sm font-black uppercase tracking-widest text-black">
              {isEdit ? 'Edit Event' : 'Create New Event'}
            </h2>
            <p className="text-[11px] text-gray-500 mt-0.5">
              {isEdit ? 'Modify your campus event details.' : 'Quickly set up your campus event.'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="ml-auto w-8 h-8 border-2 border-black bg-white flex items-center justify-center hover:bg-black hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </div>

        {/* ── Body ── */}
        <form
          id="event-form"
          onSubmit={handleSubmit}
          className="overflow-y-auto flex-1 px-6 py-5 flex flex-col gap-5"
          noValidate
        >
          {/* Banner */}
          <Field label="Event Banner">
            <BannerPicker
              selectedColor={form.bannerColor}
              onSelect={(c) => set('bannerColor', c)}
              customImage={form.bannerImage}
              onImageChange={(img) => { set('bannerImage', img); set('bannerColor', '#FFFFFF'); }}
            />
          </Field>

          {/* Name */}
          <Field label="Event Name" required error={errors.name}>
            <input
              type="text"
              maxLength={100}
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              placeholder="e.g. Annual Networking Gala"
              className={inputCls}
              autoFocus
            />
          </Field>

          {/* Description */}
          <Field label="Description" error={errors.description}>
            <textarea
              rows={4}
              maxLength={500}
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              placeholder="Tell students what this event is about..."
              className={`${inputCls} resize-none leading-relaxed`}
            />
            <span className="text-[10px] text-gray-400 self-end">
              {form.description.length}/500
            </span>
          </Field>

          {/* Date & Time row */}
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date" required error={errors.date}>
              <div className="relative">
                <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => set('date', e.target.value)}
                  className={`${inputCls} pl-9`}
                />
              </div>
            </Field>
            <Field label="Time" required error={errors.time}>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <input
                  type="time"
                  value={form.time}
                  onChange={(e) => set('time', e.target.value)}
                  className={`${inputCls} pl-9`}
                />
              </div>
            </Field>
          </div>

          {/* Venue */}
          <Field label="Venue / Location" required error={errors.venue}>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              <input
                type="text"
                maxLength={120}
                value={form.venue}
                onChange={(e) => set('venue', e.target.value)}
                placeholder="Search for a location..."
                className={`${inputCls} pl-9`}
              />
            </div>
          </Field>

          {/* Category */}
          <Field label="Category">
            <select
              value={form.category}
              onChange={(e) => set('category', e.target.value)}
              className={`${inputCls} cursor-pointer`}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </Field>

          {/* Anonymous chat toggle */}
          <div className="border-2 border-black bg-white px-4 py-3 flex items-center justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-black">
                Enable Anonymous Chat
              </p>
              <p className="text-[11px] text-gray-500 mt-0.5">
                Allow students to discuss this event privately.
              </p>
            </div>
            <Toggle
              checked={form.anonymousChat}
              onChange={(val) => set('anonymousChat', val)}
            />
          </div>
        </form>

        {/* ── Footer ── */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t-2 border-black bg-white flex-shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 border-2 border-black bg-white text-xs font-black uppercase tracking-widest hover:bg-gray-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="event-form"
            className="px-6 py-2.5 border-2 border-black bg-[#FFD500] text-xs font-black uppercase tracking-widest shadow-[3px_3px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            {isEdit ? 'Save Changes' : 'Create Event'}
          </button>
        </div>
      </div>
    </div>
  );
}
