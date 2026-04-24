import Link from "next/link";
import { ArrowRight, BarChart3, FileText, MapPin } from "lucide-react";

const authHighlights = [
  { icon: MapPin, label: "Plot inventory", copy: "Keep listings readable, organized, and easier to compare." },
  { icon: FileText, label: "Enquiry pipeline", copy: "Review responses and status changes without dense tables." },
  { icon: BarChart3, label: "Team visibility", copy: "See the important counts and actions at a glance." },
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--surface-page)]">
      <div className="pointer-events-none absolute inset-0 auth-grid opacity-50" />
      <div className="pointer-events-none absolute left-0 top-0 h-[380px] w-[380px] rounded-full bg-emerald-100 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[320px] w-[320px] rounded-full bg-blue-100 blur-3xl" />

      <div className="relative z-10 flex min-h-screen">
        <div className="hidden w-[44%] min-w-[420px] flex-col justify-between border-r border-[var(--border-soft)] bg-white/75 px-10 py-10 backdrop-blur lg:flex">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-base font-semibold text-[var(--text-primary)]">Plots Platform</p>
                <p className="text-xs text-[var(--text-secondary)]">Light SaaS workspace</p>
              </div>
            </Link>

            <div className="mt-16">
              <p className="section-kicker mb-3">Welcome</p>
              <h1 className="max-w-md text-4xl font-semibold leading-tight text-[var(--text-primary)]">
                Step into a cleaner workspace for plot operations.
              </h1>
              <p className="mt-4 max-w-lg text-base leading-7 text-[var(--text-secondary)]">
                Access a brighter dashboard with higher spacing, better hierarchy, and softer UI patterns that make every screen easier to use.
              </p>
            </div>

            <div className="mt-10 space-y-4">
              {authHighlights.map(({ icon: Icon, label, copy }) => (
                <div key={label} className="app-shell-card p-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--surface-subtle)] text-[var(--accent-secondary)]">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{label}</p>
                      <p className="mt-1 text-sm leading-6 text-[var(--text-secondary)]">{copy}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-secondary)]">
            Back to product overview
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 py-10 sm:px-8">
          {children}
        </div>
      </div>
    </div>
  );
}
