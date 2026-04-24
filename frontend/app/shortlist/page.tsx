"use client";

import { useEffect, useState } from "react";
import { Bookmark } from "lucide-react";
import toast from "react-hot-toast";
import { PlotCard } from "@/components/plots/PlotCard";
import { ErrorFallback } from "@/components/ui/ErrorFallback";
import { PageLoader } from "@/components/ui/LoadingSpinner";
import { getShortlist, removeFromShortlist } from "@/lib/services/enquiry";
import type { Plot, Shortlist } from "@/types";

export default function ShortlistPage() {
  const [items, setItems] = useState<Shortlist[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);

    const res = await getShortlist();
    setLoading(false);

    if (!res.success) {
      setError(res.error ?? "Failed to load shortlist");
      return;
    }

    setItems(res.data);
  }

  useEffect(() => {
    void load();
  }, []);

  async function handleRemove(plotId: string) {
    const res = await removeFromShortlist(plotId);

    if (res.success) {
      setItems((current) => current.filter((item) => item.plotId !== plotId));
      toast.success("Removed from shortlist.");
      return;
    }

    toast.error(res.error ?? "Failed to update shortlist");
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section className="app-shell-card p-7 sm:p-8">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
          <Bookmark size={24} />
        </div>
        <p className="section-kicker mb-3">Saved</p>
        <h2 className="text-3xl font-semibold text-[var(--text-primary)]">Your shortlist</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--text-secondary)]">
          Revisit the plots you marked for follow-up in a more spacious, cleaner card layout.
        </p>
      </section>

      {loading ? (
        <PageLoader message="Loading shortlisted plots..." />
      ) : error ? (
        <ErrorFallback message={error} onRetry={load} />
      ) : items.length === 0 ? (
        <div className="app-shell-card p-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--surface-subtle)] text-[var(--text-secondary)]">
            <Bookmark size={28} />
          </div>
          <h3 className="mt-5 text-lg font-semibold text-[var(--text-primary)]">No saved plots yet</h3>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">Browse plots and save the ones you want to revisit later.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) =>
            item.plot ? (
              <PlotCard
                key={item.id}
                plot={item.plot as Plot}
                isShortlisted
                onToggleShortlist={() => handleRemove(item.plotId)}
              />
            ) : null
          )}
        </div>
      )}
    </div>
  );
}
