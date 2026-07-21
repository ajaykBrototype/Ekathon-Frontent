import React from 'react';
import { useNavigate } from 'react-router-dom';
import Input from "../ui/Input";
import PasswordInput from "../ui/PasswordInput";
import LoginActions from "./LoginActions";
import LoginFooter from "./LoginFooter";

export default function LoginForm() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Navigate to home page after login
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-[#242424] flex items-center justify-center p-2 md:p-4">
      {/* Outer White Container */}
      <div className="w-full max-w-[900px] bg-white pt-8 pb-12 px-6 md:px-10 relative flex justify-center shadow-lg">
        
        {/* Main Form Box */}
        <div className="w-full max-w-[400px] border-2 border-black p-6 md:p-8 my-4">
          
          {/* Logo */}
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-black p-1.5 rounded-sm flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white w-5 h-5">
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
                <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
              </svg>
            </div>
            <span className="font-extrabold text-lg tracking-tight text-black">Campus Connect</span>
          </div>

          {/* Heading */}
          <div className="mb-6">
            <h1 className="text-2xl font-extrabold text-black mb-1 opacity-95">
              Welcome Back <span className="inline-block origin-bottom-right rotate-12">👋</span>
            </h1>
            <p className="text-xs text-gray-500 font-medium">
              Sign in to continue chatting anonymously with students.
            </p>
          </div>

          {/* Form */}
          <form className="space-y-3" onSubmit={handleSubmit}>
            <Input 
              label="EMAIL" 
              placeholder="student@university.edu" 
              type="email"
            />
            
            <PasswordInput 
              label="PASSWORD" 
              placeholder="••••••••" 
            />

            <LoginActions />
          </form>

          <LoginFooter />
        </div>

        {/* Bottom Right Decoration */}
        <div className="absolute bottom-6 right-8 flex flex-col items-end">
          <div className="text-gray-200 font-bold leading-none text-xl mb-1">01</div>
          <div className="text-gray-200 font-semibold text-[9px] tracking-widest uppercase mb-2">CONNECT</div>
          <div className="w-14 h-[2px] bg-gray-200"></div>
        </div>
      </div>
    </div>
  );
}
