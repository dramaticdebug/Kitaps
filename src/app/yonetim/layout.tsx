import React from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminTopNav from '@/components/admin/AdminTopNav';
import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  // In production, this will redirect if not logged in.
  // In development, getSession() always returns a dev-admin.
  if (!session) {
    redirect('/yonetim/login');
  }

  return (
    <div className="min-h-screen bg-[#0a0015] text-[#f0e6ff] flex">
      {/* Fixed Sidebar */}
      <AdminSidebar />

      {/* Main Content Scrollable Area */}
      <main className="flex-1 ml-64 min-h-screen flex flex-col relative overflow-hidden">
        {/* Animated background stars (using the same global background style) */}
        <div className="fixed inset-0 pointer-events-none opacity-30">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(147,51,234,0.1),_transparent_70%)]" />
        </div>

        <AdminTopNav user={session} />
        
        <div className="p-8 relative z-10 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
