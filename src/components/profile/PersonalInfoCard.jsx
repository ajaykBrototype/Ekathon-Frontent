import React, { useState } from 'react';

const INITIAL = {
  fullName: 'Alex Walker',
  username: 'alex_walker_99',
  email: 'a.walker@campus.edu',
  batch: 'BootCamp 2025',
};

export default function PersonalInfoCard() {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(INITIAL);
  const [saved, setSaved] = useState(INITIAL);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = () => {
    setSaved(form);
    setEditing(false);
  };

  const handleCancel = () => {
    setForm(saved);
    setEditing(false);
  };

  const Field = ({ label, name, readOnly = false }) => (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-extrabold tracking-widest uppercase text-black">
        {label}
      </label>
      <input
        name={name}
        value={form[name]}
        onChange={handleChange}
        readOnly={readOnly || !editing}
        className={`w-full px-4 py-3 text-sm font-medium border border-gray-300 focus:outline-none focus:border-black transition-colors ${
          readOnly ? 'bg-[#F5F1E8] text-gray-500 cursor-not-allowed' : editing ? 'bg-white' : 'bg-white'
        }`}
      />
    </div>
  );

  return (
    <div className="border-2 border-black shadow-[4px_4px_0_0_rgb(0,0,0)]">
      {/* Card Header */}
      <div className="bg-[#FFD500] border-b-2 border-black px-6 py-3">
        <span className="text-[11px] font-extrabold tracking-widest uppercase text-black">
          Personal Information
        </span>
      </div>

      {/* Form Body */}
      <div className="bg-white px-6 py-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Full Name" name="fullName" />
        <Field label="Username" name="username" />
        <Field label="Email (Read Only)" name="email" readOnly />
        <Field label="Batch" name="batch" />
      </div>

      {/* Actions */}
      <div className="bg-white px-6 pb-6 flex justify-end gap-3">
        {editing ? (
          <>
            <button
              onClick={handleCancel}
              className="border-2 border-black px-5 py-2.5 text-[11px] font-extrabold tracking-widest uppercase hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="bg-[#FFD500] border-2 border-black px-5 py-2.5 text-[11px] font-extrabold tracking-widest uppercase shadow-[3px_3px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
            >
              Save Changes
            </button>
          </>
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="bg-[#FFD500] border-2 border-black px-5 py-2.5 text-[11px] font-extrabold tracking-widest uppercase shadow-[3px_3px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
          >
            Edit Profile
          </button>
        )}
      </div>
    </div>
  );
}
