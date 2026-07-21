import React, { useState } from 'react';
import ChangePasswordModal from './ChangePasswordModal';

export default function SecurityCard() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="border-2 border-black shadow-[4px_4px_0_0_rgb(0,0,0)]">
        {/* Lime Header */}
        <div className="bg-[#CCFF00] border-b-2 border-black px-6 py-3">
          <span className="text-[11px] font-extrabold tracking-widest uppercase text-black">
            Password &amp; Security
          </span>
        </div>

        {/* Body */}
        <div className="bg-white px-6 py-6">
          <button
            onClick={() => setShowModal(true)}
            className="w-full bg-[#FFD500] border-2 border-black py-3.5 text-[11px] font-extrabold tracking-widest uppercase shadow-[3px_3px_0_0_rgb(0,0,0)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
          >
            Change Password
          </button>
        </div>
      </div>

      {showModal && <ChangePasswordModal onClose={() => setShowModal(false)} />}
    </>
  );
}
