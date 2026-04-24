"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Calendar, FileText, MapPin } from "lucide-react";
import { EnquiryStatusBadge } from "@/components/enquiry/EnquiryStatusBadge";
import { ErrorFallback } from "@/components/ui/ErrorFallback";
import { PageLoader } from "@/components/ui/LoadingSpinner";
import { timeAgo } from "@/lib/utils";
import { getMyEnquiries } from "@/lib/services/enquiry";
import type { Enquiry } from "@/types";

export default function EnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);

    const res = await getMyEnquiries();
    setLoading(false);

    if (!res.success) {
      setError(res.error ?? "Failed to load enquiries");
      return;
    }

    setEnquiries(res.data);
  }

  useEffect(() => {
    void load();
  }, []);

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <section className="app-shell-card p-7 sm:p-8">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]">
          <FileText size={24} />
        </div>
        <p className="section-kicker mb-3">Enquiries</p>
        <h2 className="text-3xl font-semibold text-[var(--text-primary)]">Track your enquiries</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--text-secondary)]">
          Review every message, follow its status, and keep admin remarks visible without the old heavy panels.
        </p>
      </section>

      {loading ? (
        <PageLoader message="Loading enquiries..." />
      ) : error ? (
        <ErrorFallback message={error} onRetry={load} />
      ) : enquiries.length === 0 ? (
        <div className="app-shell-card p-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--surface-subtle)] text-[var(--text-secondary)]">
            <FileText size={28} />
          </div>
          <h3 className="mt-5 text-lg font-semibold text-[var(--text-primary)]">No enquiries yet</h3>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">Browse plots and send your first message to start the conversation.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {enquiries.map((enquiry) => (
            <div key={enquiry.id} className="app-shell-card p-5 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <EnquiryStatusBadge status={enquiry.status} />
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)]">
                      <Calendar size={12} />
                      {timeAgo(enquiry.createdAt)}
                    </span>
                  </div>

                  {enquiry.plot && (
                    <Link
                      href={`/plots/${enquiry.plotId}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-secondary)]"
                    >
                      <MapPin size={14} />
                      {enquiry.plot.title ?? enquiry.plotId}
                    </Link>
                  )}
                </div>
              </div>

              <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">{enquiry.message}</p>

              {enquiry.remarks && (
                <div className="mt-4 rounded-xl bg-[var(--surface-subtle)] px-4 py-3 text-sm text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--text-primary)]">Admin remark:</span> {enquiry.remarks}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
