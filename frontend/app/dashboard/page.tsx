"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Bookmark, FileText, LayoutDashboard, MapPin } from "lucide-react";
import { getMyEnquiries, getShortlist } from "@/lib/services/enquiry";
import { getPlots } from "@/lib/services/plots";
import { useAuthStore } from "@/store/useAuthStore";

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const [stats, setStats] = useState({ plots: 0, enquiries: 0, shortlisted: 0 });

  useEffect(() => {
    async function load() {
      const [plotsRes, enquiriesRes, shortlistRes] = await Promise.all([
        getPlots({ status: "AVAILABLE" }),
        getMyEnquiries(),
        getShortlist(),
      ]);

      setStats({
        plots: plotsRes.data?.length ?? 0,
        enquiries: enquiriesRes.data?.length ?? 0,
        shortlisted: shortlistRes.data?.length ?? 0,
      });
    }

    void load();
  }, []);

  const welcomeName = user?.companyName ?? user?.email ?? "there";

  const statCards = [
    {
      label: "Available Plots",
      value: stats.plots,
      icon: MapPin,
      href: "/plots",
      tone: "bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]",
    },
    {
      label: "My Enquiries",
      value: stats.enquiries,
      icon: FileText,
      href: "/enquiries",
      tone: "bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]",
    },
    {
      label: "Shortlisted",
      value: stats.shortlisted,
      icon: Bookmark,
      href: "/shortlist",
      tone: "bg-slate-100 text-slate-700",
    },
  ];

  const quickLinks = [
    {
      href: "/plots",
      label: "Browse plots",
      desc: "Search the latest listings with clean filters and softer cards.",
      icon: MapPin,
    },
    {
      href: "/shortlist",
      label: "Review shortlist",
      desc: "Jump back into saved opportunities without visual clutter.",
      icon: Bookmark,
    },
    {
      href: "/enquiries",
      label: "Follow enquiries",
      desc: "Track responses and status updates from the same workspace.",
      icon: FileText,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="app-shell-card p-7 sm:p-8">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
            <LayoutDashboard size={24} />
          </div>
          <p className="section-kicker mb-3">Dashboard</p>
          <h2 className="text-3xl font-semibold text-[var(--text-primary)]">
            Welcome back, {welcomeName}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--text-secondary)]">
            Your workspace is now tuned for lighter surfaces, clearer hierarchy, and better readability while you review plots and enquiries.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/plots" className="btn-primary px-5 py-3">
              Explore plots
            </Link>
            <Link href="/enquiries" className="btn-secondary px-5 py-3">
              Review enquiries
            </Link>
          </div>
        </div>

        <div className="app-shell-card p-6">
          <p className="section-kicker mb-3">Snapshot</p>
          <h3 className="text-xl font-semibold text-[var(--text-primary)]">Portfolio summary</h3>
          <div className="mt-6 space-y-4">
            {statCards.map((card) => (
              <div key={card.label} className="flex items-center justify-between rounded-xl bg-[var(--surface-subtle)] px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-full ${card.tone}`}>
                    <card.icon size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">{card.label}</p>
                    <p className="text-xs text-[var(--text-secondary)]">Live count in your workspace</p>
                  </div>
                </div>
                <p className="text-2xl font-semibold text-[var(--text-primary)]">{card.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {statCards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="app-shell-card p-6 transition-all duration-200 hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div className={`flex h-12 w-12 items-center justify-center rounded-full ${card.tone}`}>
                <card.icon size={20} />
              </div>
              <ArrowRight size={16} className="text-[var(--text-secondary)]" />
            </div>
            <p className="mt-5 text-3xl font-semibold text-[var(--text-primary)]">{card.value}</p>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">{card.label}</p>
          </Link>
        ))}
      </section>

      <section>
        <div className="mb-4">
          <p className="section-kicker mb-2">Quick Actions</p>
          <h3 className="text-2xl font-semibold text-[var(--text-primary)]">Move through the workspace faster</h3>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {quickLinks.map(({ href, label, desc, icon: Icon }) => (
            <Link key={href} href={href} className="app-shell-card p-6 transition-all duration-200 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-subtle)] text-[var(--accent-secondary)]">
                <Icon size={20} />
              </div>
              <h4 className="mt-5 text-lg font-semibold text-[var(--text-primary)]">{label}</h4>
              <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{desc}</p>
              <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-secondary)]">
                Open
                <ArrowRight size={15} />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
