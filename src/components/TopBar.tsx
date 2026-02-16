"use client";

import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import Link from "next/link";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/analytics": "Analytics",
  "/produktsuche": "Produktsuche",
  "/content": "Content",
  "/affiliate": "Affiliate",
  "/settings": "Einstellungen",
};

export function TopBar() {
  const pathname = usePathname();
  const pageTitle = pageTitles[pathname] || "Seite";
  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200/60">
      <div className="flex items-center justify-between h-16 px-6 lg:px-8">
        <div className="flex items-center gap-2 pl-12 lg:pl-0">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1.5 text-sm">
            <Link
              href="/"
              className="text-slate-400 hover:text-slate-600 transition-colors"
            >
              <Home className="h-4 w-4" />
            </Link>
            {!isHome && (
              <>
                <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
                <span className="text-slate-700 font-medium">{pageTitle}</span>
              </>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            System aktiv
          </div>
        </div>
      </div>
    </header>
  );
}
