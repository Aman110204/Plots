"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { LogOut, Menu, Sparkles, User } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import type { NavItem } from "./navConfig";
import { getPageMeta } from "./navConfig";

interface NavbarProps {
  navItems: NavItem[];
  onMenuClick: () => void;
}

export function Navbar({ navItems, onMenuClick }: NavbarProps) {
  const pathname = usePathname();
  const { user, role, isAuthenticated, logout } = useAuth();
  const displayName = user?.companyName ?? user?.email?.split("@")[0] ?? "Account";
  const meta = getPageMeta(pathname);
  const roleTone =
    role === "ADMIN"
      ? "bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]"
      : "bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]";

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-soft)] bg-white/90 shadow-sm backdrop-blur">
      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            onClick={onMenuClick}
            aria-label="Open navigation"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-soft)] bg-white text-[var(--text-secondary)] shadow-sm transition-all duration-200 hover:shadow-md lg:hidden"
          >
            <Menu size={18} />
          </button>

          <div className="min-w-0">
            <p className="section-kicker mb-1">{meta.kicker}</p>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate text-xl font-semibold text-[var(--text-primary)]">{meta.title}</h1>
              <span className="hidden items-center gap-1 rounded-full bg-[var(--accent-primary-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-primary)] sm:inline-flex">
                <Sparkles size={12} />
                Light workspace
              </span>
            </div>
            <p className="mt-1 hidden text-sm text-[var(--text-secondary)] sm:block">{meta.description}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <div className="hidden items-center gap-3 rounded-xl border border-[var(--border-soft)] bg-white px-3 py-2 shadow-sm md:flex">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface-muted)] text-[var(--text-secondary)]">
                  <User size={17} />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[var(--text-primary)]">{displayName}</p>
                  <p className="truncate text-xs text-[var(--text-secondary)]">{user?.email}</p>
                </div>
                <span className={clsx("rounded-full px-2.5 py-1 text-xs font-semibold", roleTone)}>
                  {role}
                </span>
              </div>
              <button onClick={logout} className="btn-secondary px-4 py-2.5">
                <LogOut size={15} />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]">
                Sign in
              </Link>
              <Link href="/register" className="btn-primary px-4 py-2.5">
                Get started
              </Link>
            </>
          )}
        </div>
      </div>

      {navItems.length > 0 && (
        <div className="border-t border-[var(--border-soft)] bg-white lg:hidden">
          <nav className="flex gap-2 overflow-x-auto px-4 py-3 sm:px-6">
            {navItems.map((item) => {
              const active = pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    "whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-all duration-200",
                    active
                      ? "bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] shadow-sm"
                      : "bg-[var(--surface-subtle)] text-[var(--text-secondary)]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
