"use client";

import { SessionProvider } from "next-auth/react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <div className="min-h-screen bg-slate-50/50">
        <Sidebar />
        <div className="lg:pl-[260px]">
          <TopBar />
          <main className="p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </SessionProvider>
  );
}
