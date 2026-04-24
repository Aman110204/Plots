"use client";

import { useCallback, useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import toast from "react-hot-toast";
import { PlotCard } from "@/components/plots/PlotCard";
import { PlotFiltersBar } from "@/components/plots/PlotFilters";
import { ErrorFallback } from "@/components/ui/ErrorFallback";
import { PageLoader } from "@/components/ui/LoadingSpinner";
import { addToShortlist, getShortlist, removeFromShortlist } from "@/lib/services/enquiry";
import { getPlots } from "@/lib/services/plots";
import type { Plot, PlotFilters } from "@/types";

export default function PlotsPage() {
  const [plots, setPlots] = useState<Plot[]>([]);
  const [shortlistIds, setShortlistIds] = useState<Set<string>>(new Set());
  const [filters, setFilters] = useState<PlotFilters>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    const [plotsRes, shortlistRes] = await Promise.all([getPlots(filters), getShortlist()]);
    setLoading(false);

    if (!plotsRes.success) {
      setError(plotsRes.error ?? "Failed to load plots");
      return;
    }

    setPlots(plotsRes.data);

    if (shortlistRes.success) {
      setShortlistIds(new Set(shortlistRes.data.map((item) => item.plotId)));
    }
  }, [filters]);

  useEffect(() => {
    void load();
  }, [load]);

  async function toggleShortlist(plotId: string) {
    const isShortlisted = shortlistIds.has(plotId);

    if (isShortlisted) {
      const res = await removeFromShortlist(plotId);

      if (res.success) {
        setShortlistIds((current) => {
          const next = new Set(current);
          next.delete(plotId);
          return next;
        });
        toast.success("Removed from shortlist.");
      } else {
        toast.error(res.error ?? "Failed to update shortlist");
      }

      return;
    }

    const res = await addToShortlist(plotId);

    if (res.success) {
      setShortlistIds((current) => new Set([...current, plotId]));
      toast.success("Added to shortlist.");
      return;
    }

    toast.error(res.error ?? "Failed to update shortlist");
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section className="app-shell-card p-7 sm:p-8">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
          <MapPin size={24} />
        </div>
        <p className="section-kicker mb-3">Inventory</p>
        <h2 className="text-3xl font-semibold text-[var(--text-primary)]">Browse available plots</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--text-secondary)]">
          Scan listings in a lighter grid with more spacing, cleaner metadata, and quick shortlist actions.
        </p>
        <div className="mt-5 inline-flex rounded-full bg-[var(--surface-subtle)] px-3 py-1.5 text-sm font-semibold text-[var(--text-secondary)]">
          {plots.length} plots currently visible
        </div>
      </section>

      <PlotFiltersBar filters={filters} onChange={setFilters} />

      {loading ? (
        <PageLoader message="Loading plots..." />
      ) : error ? (
        <ErrorFallback message={error} onRetry={load} />
      ) : plots.length === 0 ? (
        <div className="app-shell-card p-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--surface-subtle)] text-[var(--text-secondary)]">
            <MapPin size={28} />
          </div>
          <h3 className="mt-5 text-lg font-semibold text-[var(--text-primary)]">No plots match your filters</h3>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">Try widening the search or clearing a few filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {plots.map((plot) => (
            <PlotCard
              key={plot.id}
              plot={plot}
              isShortlisted={shortlistIds.has(plot.id)}
              onToggleShortlist={toggleShortlist}
            />
          ))}
        </div>
      )}
    </div>
  );
}
