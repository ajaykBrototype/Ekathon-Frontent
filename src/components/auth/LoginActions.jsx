import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginActions() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col mt-2">
      <div className="flex justify-end mb-4">
        <a href="#" className="text-xs font-bold text-[#8c6b22] hover:underline">
          Forgot Password?
        </a>
      </div>
      
      <button 
        type="submit" 
        className="w-full bg-[#FFD500] text-black font-extrabold text-sm tracking-wide py-3 border-2 border-black rounded-none hover:bg-[#e6c100] transition-colors"
      >
        SIGN IN
      </button>

      <div className="flex items-center my-4">
        <div className="flex-grow border-t border-gray-200"></div>
        <span className="px-4 text-[11px] text-gray-400 font-semibold uppercase">OR</span>
        <div className="flex-grow border-t border-gray-200"></div>
      </div>
      
      <div className="text-center mb-3">
        <span className="text-xs text-black font-semibold">Don't have an account?</span>
      </div>

      <button 
        type="button" 
        onClick={() => navigate('/register')}
        className="w-full bg-white text-black font-extrabold text-sm tracking-wide py-3 border-2 border-black rounded-none hover:bg-gray-50 transition-colors"
      >
        CREATE ACCOUNT
      </button>
    </div>
  );
}
