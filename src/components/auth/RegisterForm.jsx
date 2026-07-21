import React from 'react';
import { GraduationCap, CheckCircle2, Lock, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function RegisterForm() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#F6F5F2] flex items-center justify-center p-4 py-8">
      {/* Outer White Container with brutalist shadow */}
      <div className="w-full max-w-[480px] bg-white border-[3px] border-black p-8 md:px-10 md:py-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative flex flex-col">
        
        {/* Logo and Header */}
        <div className="flex flex-col items-center mb-8">
          <GraduationCap className="w-12 h-12 mb-3 text-black" strokeWidth={2.5} />
          <h1 className="text-2xl font-extrabold tracking-tight text-black">Campus Connect</h1>
          <p className="text-[11px] font-bold text-gray-500 tracking-widest mt-1.5 uppercase">Create Your Account</p>
        </div>

        {/* Info Box */}
        <div className="bg-[#EAE8FE] border-2 border-black p-4 mb-7">
          <div className="flex items-center space-x-2 mb-2">
            <CheckCircle2 className="w-4 h-4 text-black fill-black text-white" strokeWidth={3} />
            <h3 className="font-extrabold text-xs text-black">Verify Your Official Email</h3>
          </div>
          <p className="text-xs text-black font-medium leading-relaxed opacity-80">
            Please enter the email address you registered with the BootCamp authorities. We will send a verification link to this email. After verification, you'll be able to create your username and password.
          </p>
        </div>

        {/* Form */}
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="flex flex-col space-y-2">
            <label className="text-[10px] font-extrabold tracking-widest text-black uppercase flex justify-between">
              <span>Official Email Address</span>
              <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="student@university.edu"
              className="w-full px-4 py-3 text-sm font-medium text-black border border-gray-400 rounded-none focus:outline-none focus:border-black placeholder-gray-400"
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-[#FFD500] text-black font-extrabold text-sm tracking-wide py-3.5 border-2 border-black rounded-none flex items-center justify-center space-x-2 hover:bg-[#e6c100] transition-colors"
          >
            <span>SEND VERIFICATION EMAIL</span>
            <Send className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </form>

        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-black"></div>
          <span className="px-4 text-[10px] text-gray-600 font-extrabold uppercase tracking-widest">OR</span>
          <div className="flex-grow border-t border-black"></div>
        </div>

        <button 
          type="button" 
          onClick={() => navigate('/login')}
          className="w-full bg-white text-black font-extrabold text-sm tracking-wide py-3.5 border-2 border-black rounded-none hover:bg-gray-50 transition-colors mb-7"
        >
          ALREADY HAVE AN ACCOUNT? SIGN IN
        </button>

        {/* Footer info text */}
        <div className="flex space-x-3 text-gray-500 opacity-90">
          <Lock className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={2} />
          <p className="text-[10px] font-bold leading-[1.4]">
            Only email addresses registered with the BootCamp authorities are eligible for account creation. Your privacy and academic integrity are our top priorities.
          </p>
        </div>

      </div>
    </div>
  );
}
