import React, { useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { X } from 'lucide-react';

function PasswordField({ label, placeholder, value, onChange, hint }) {
  const [show, setShow] = useState(false);
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <label className="text-[10px] font-extrabold tracking-widest uppercase text-black">
          {label}
        </label>
        {hint && (
          <a href="#" className="text-[10px] font-bold text-[#8c6b22] hover:underline">
            Forgot Password?
          </a>
        )}
      </div>
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="w-full px-4 py-3 text-sm font-medium border border-gray-300 focus:outline-none focus:border-black bg-white"
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black focus:outline-none"
        >
          {show ? <EyeOff strokeWidth={2} className="w-4 h-4" /> : <Eye strokeWidth={2} className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}

export default function ChangePasswordModal({ onClose }) {
  const [current, setCurrent] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = () => {
    setError('');
    if (!current || !newPass || !confirm) {
      setError('All fields are required.');
      return;
    }
    if (newPass.length < 12) {
      setError('New password must be at least 12 characters.');
      return;
    }
    if (newPass !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setSuccess(true);
    setTimeout(onClose, 1800);
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white border-2 border-black w-full max-w-[500px] shadow-[8px_8px_0_0_rgb(0,0,0)] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between bg-[#FFD500] border-b-2 border-black px-6 py-4 shrink-0">
          <span className="text-sm font-extrabold tracking-widest uppercase text-black">Security</span>
          <button onClick={onClose} className="hover:opacity-60 transition-opacity focus:outline-none">
            <X strokeWidth={2.5} className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 pt-6 pb-0 flex flex-col gap-5">
          <div>
            <h2 className="text-xl font-extrabold text-black mb-1">Change Password</h2>
            <p className="text-xs text-gray-600 font-medium leading-relaxed">
              Update your account credentials to maintain high-level security protocols.
            </p>
          </div>

          {success ? (
            <div className="py-6 text-center">
              <p className="text-sm font-bold text-green-700">✅ Password updated successfully!</p>
            </div>
          ) : (
            <>
              <PasswordField
                label="Current Password"
                placeholder="••••••••••••"
                value={current}
                onChange={(e) => setCurrent(e.target.value)}
                hint
              />
              <PasswordField
                label="New Password"
                placeholder="Min. 12 characters"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
              />
              <PasswordField
                label="Confirm New Password"
                placeholder="Re-enter password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
              />

              {error && (
                <p className="text-xs font-bold text-red-600 -mt-2">{error}</p>
              )}
            </>
          )}
        </div>

        {/* Footer Actions */}
        {!success && (
          <div className="px-6 py-5 flex flex-col gap-3 mt-2">
            <button
              onClick={handleSubmit}
              className="w-full bg-[#FFD500] border-2 border-black py-3.5 text-xs font-extrabold tracking-widest uppercase shadow-[4px_4px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all"
            >
              Update Password
            </button>
            <button
              onClick={onClose}
              className="w-full border-2 border-black py-3.5 text-xs font-extrabold tracking-widest uppercase hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        )}

        {/* Security Tip */}
        <div className="mx-6 mb-6 border border-dashed border-gray-400 px-4 py-3 flex space-x-3 bg-gray-50 mt-1">
          <Lock strokeWidth={2} className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
          <p className="text-[10px] font-bold text-gray-600 leading-relaxed">
            Use a strong password to keep your account secure. We recommend a mix of uppercase, numbers, and symbols.
          </p>
        </div>
      </div>
    </div>
  );
}
