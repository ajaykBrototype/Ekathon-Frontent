import React from 'react';
import Navbar from '../components/layout/Navbar';
import ProfileSidebar from '../components/profile/ProfileSidebar';
import PersonalInfoCard from '../components/profile/PersonalInfoCard';
import SecurityCard from '../components/profile/SecurityCard';

export default function Profile() {
  return (
    <div className="min-h-screen bg-[#F6F5F2] flex flex-col">
      <Navbar activePage="profile" />

      <main className="flex-grow px-6 md:px-12 py-10 max-w-[1200px] mx-auto w-full">
        {/* Page Header */}
        <div className="border-l-4 border-black pl-5 mb-10">
          <h1 className="text-4xl md:text-5xl font-black text-black uppercase tracking-tight leading-none">
            My Profile
          </h1>
          <p className="text-sm text-gray-500 font-medium mt-2 max-w-[480px] leading-relaxed">
            Manage your account, personal information, and security settings within the university ecosystem.
          </p>
        </div>

        {/* Content Grid */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Left Sidebar */}
          <ProfileSidebar />

          {/* Right Content Col */}
          <div className="flex-1 flex flex-col gap-6">
            <PersonalInfoCard />
            <SecurityCard />
          </div>
        </div>
      </main>
    </div>
  );
}
