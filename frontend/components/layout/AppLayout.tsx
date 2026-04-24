"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import clsx from "clsx";
import { ArrowUpRight, MapPin, X } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Navbar } from "./Navbar";
import { NAV_ITEMS } from "./navConfig";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { role } = useAuth();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const navItems = NAV_ITEMS.filter((item) => item.roles.includes(role ?? "BUSINESS"));

  const sidebar = (
    <div className="flex h-full flex-col">
      <Link href="/" className="mb-8 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
          <MapPin size={20} />
        </div>
        <div>
          <p className="text-sm font-semibold text-[var(--text-primary)]">Plots Platform</p>
          <p className="text-xs text-[var(--text-secondary)]">Light workspace</p>
        </div>
      </Link>

      <div className="mb-4 px-2">
        <p className="section-kicker">Navigation</p>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const active = pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileNavOpen(false)}
              className={clsx(
                "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",
                active
                  ? "bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] shadow-sm"
                  : "text-[var(--text-secondary)] hover:bg-slate-50 hover:text-[var(--text-primary)]"
              )}
            >
              <span className="flex items-center gap-3">
                <span
                  className={clsx(
                    "flex h-9 w-9 items-center justify-center rounded-lg transition-all duration-200",
                    active ? "bg-white text-[var(--accent-primary)]" : "bg-slate-100 text-[var(--text-secondary)]"
                  )}
                >
                  <item.icon size={18} />
                </span>
                {item.label}
              </span>
              {active && <ArrowUpRight size={15} />}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-subtle)] p-5 shadow-sm">
        <p className="text-sm font-semibold text-[var(--text-primary)]">Cleaner workflow</p>
        <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
          White surfaces, softer shadows, and more spacing make day-to-day work easier to scan.
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--surface-page)]">
      <div className="mx-auto flex min-h-screen w-full max-w-[1600px]">
        <aside className="hidden w-72 shrink-0 border-r border-[var(--border-soft)] bg-white/90 px-6 py-6 lg:flex lg:flex-col">
          {sidebar}
        </aside>

        {mobileNavOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              aria-label="Close navigation"
              className="absolute inset-0 bg-slate-900/20 backdrop-blur-sm"
              onClick={() => setMobileNavOpen(false)}
            />
            <aside className="relative flex h-full w-[84%] max-w-xs flex-col bg-white px-5 py-5 shadow-xl">
              <div className="mb-4 flex items-center justify-end">
                <button
                  aria-label="Close navigation"
                  onClick={() => setMobileNavOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-soft)] bg-white text-[var(--text-secondary)]"
                >
                  <X size={18} />
                </button>
              </div>
              {sidebar}
            </aside>
          </div>
        )}

        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <Navbar navItems={navItems} onMenuClick={() => setMobileNavOpen(true)} />
          <main className="flex-1 px-4 pb-8 pt-6 sm:px-6 lg:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
