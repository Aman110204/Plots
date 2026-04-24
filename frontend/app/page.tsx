import Link from "next/link";
import { ArrowRight, BarChart3, Bookmark, MapPin, ShieldCheck } from "lucide-react";

const features = [
  { icon: MapPin, label: "Inventory tracking", description: "Organize live availability with cleaner plot cards and detail views." },
  { icon: BarChart3, label: "Activity overview", description: "See available plots, enquiries, and saved interest from one dashboard." },
  { icon: ShieldCheck, label: "Role aware access", description: "Give admins and business users a focused, readable workspace." },
];

const highlights = [
  { value: "35+", label: "sample plots" },
  { value: "6", label: "plot categories" },
  { value: "1", label: "shared workspace" },
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--surface-page)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(circle_at_top_left,rgba(22,163,74,0.10),transparent_34%),radial-gradient(circle_at_top_right,rgba(37,99,235,0.12),transparent_28%)]" />
      <div className="pointer-events-none absolute inset-0 auth-grid opacity-50" />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
            <MapPin size={20} />
          </div>
          <div>
            <p className="text-base font-semibold text-[var(--text-primary)]">Plots Platform</p>
            <p className="text-xs text-[var(--text-secondary)]">Light SaaS workspace</p>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]">
            Sign in
          </Link>
          <Link href="/register" className="btn-primary px-4 py-2.5">
            Get started
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-6 pb-16 pt-8 lg:px-8 lg:pb-24">
        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="animate-slide-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-primary)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
              Modern plot management for growing teams
            </div>

            <h1 className="max-w-3xl text-5xl font-semibold leading-tight text-[var(--text-primary)] md:text-6xl">
              Manage plots with a lighter, clearer dashboard experience.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--text-secondary)]">
              Browse listings, track enquiries, and review shortlisted properties from a clean SaaS interface
              built for readability and faster daily work.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/register" className="btn-primary px-6 py-3">
                Create your account
              </Link>
              <Link href="/login" className="btn-secondary px-6 py-3">
                Explore the workspace
              </Link>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 sm:gap-4">
              {highlights.map((item) => (
                <div key={item.label} className="app-shell-card p-4">
                  <p className="text-2xl font-semibold text-[var(--text-primary)]">{item.value}</p>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-slide-up delay-100">
            <div className="app-shell-card overflow-hidden">
              <div className="border-b border-[var(--border-soft)] bg-[var(--surface-subtle)] px-6 py-4">
                <p className="section-kicker mb-2">Preview</p>
                <h2 className="text-xl font-semibold text-[var(--text-primary)]">Clean dashboard layout</h2>
              </div>

              <div className="space-y-5 p-6">
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    { label: "Available", value: "18", tone: "bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]" },
                    { label: "Enquiries", value: "12", tone: "bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]" },
                    { label: "Shortlist", value: "07", tone: "bg-slate-100 text-slate-700" },
                  ].map((card) => (
                    <div key={card.label} className="rounded-xl border border-[var(--border-soft)] bg-white p-4 shadow-sm">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${card.tone}`}>
                        {card.label}
                      </span>
                      <p className="mt-4 text-3xl font-semibold text-[var(--text-primary)]">{card.value}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-[var(--border-soft)] bg-white p-5 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">Shortlist highlights</p>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">Review saved plots with cleaner cards and softer actions.</p>
                    </div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--surface-subtle)] text-[var(--accent-secondary)]">
                      <Bookmark size={18} />
                    </div>
                  </div>
                  <div className="space-y-3">
                    {["Corner commercial plot", "Premium residential block", "Industrial site near highway"].map((item) => (
                      <div key={item} className="flex items-center justify-between rounded-xl bg-[var(--surface-subtle)] px-4 py-3">
                        <span className="text-sm font-medium text-[var(--text-primary)]">{item}</span>
                        <ArrowRight size={16} className="text-[var(--text-secondary)]" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-5 md:grid-cols-3">
          {features.map(({ icon: Icon, label, description }) => (
            <div key={label} className="app-shell-card p-6 transition-all duration-200 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-subtle)] text-[var(--accent-secondary)]">
                <Icon size={20} />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-[var(--text-primary)]">{label}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{description}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
