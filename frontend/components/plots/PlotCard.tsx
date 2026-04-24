"use client";

import Link from "next/link";
import { Bookmark, BookmarkCheck, IndianRupee, MapPin, Maximize2 } from "lucide-react";
import { formatPrice, PLOT_TYPE_META, statusColor, statusLabel } from "@/lib/utils";
import type { Plot } from "@/types";

interface Props {
  plot: Plot;
  isShortlisted?: boolean;
  onToggleShortlist?: (plotId: string) => void;
}

export function PlotCard({ plot, isShortlisted, onToggleShortlist }: Props) {
  const { bg, text } = statusColor(plot.status);
  const typeMeta = PLOT_TYPE_META[plot.plotType] ?? PLOT_TYPE_META.RESIDENTIAL;
  const displaySize = plot.sizeSqFt || plot.size || 0;
  const image = plot.images?.[0];
  const location = [plot.locality, plot.city].filter(Boolean).join(", ");

  return (
    <div className="app-shell-card group overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative h-48 overflow-hidden bg-[var(--surface-subtle)]">
        {image ? (
          <img
            src={image}
            alt={plot.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-emerald-50 via-white to-blue-50">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-semibold"
              style={{ background: typeMeta.bg, color: typeMeta.color }}
            >
              {typeMeta.emoji}
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-[var(--text-primary)]">{typeMeta.label}</p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">Image preview unavailable</p>
            </div>
          </div>
        )}

        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span
            className="rounded-full px-3 py-1 text-xs font-semibold"
            style={{ background: bg, color: text, border: `1px solid ${text}20` }}
          >
            {statusLabel(plot.status)}
          </span>
        </div>

        {onToggleShortlist && (
          <button
            onClick={(e) => {
              e.preventDefault();
              onToggleShortlist(plot.id);
            }}
            aria-label={isShortlisted ? "Remove from shortlist" : "Add to shortlist"}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/95 text-[var(--text-secondary)] shadow-sm transition-all duration-200 hover:shadow-md"
          >
            {isShortlisted ? (
              <BookmarkCheck size={16} className="text-[var(--accent-primary)]" />
            ) : (
              <Bookmark size={16} />
            )}
          </button>
        )}
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="mb-2 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold" style={{ background: typeMeta.bg, color: typeMeta.color }}>
              {typeMeta.label}
            </p>
            <h3 className="truncate text-lg font-semibold text-[var(--text-primary)]">{plot.title}</h3>
            <p className="mt-2 flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <MapPin size={15} className="shrink-0 text-[var(--accent-secondary)]" />
              <span className="truncate">{location || "Location unavailable"}</span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 rounded-xl bg-[var(--surface-subtle)] p-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">Size</p>
            <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
              <Maximize2 size={15} className="text-[var(--accent-secondary)]" />
              {displaySize.toLocaleString()} sqft
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">Price</p>
            <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-[var(--accent-primary)]">
              <IndianRupee size={15} />
              {formatPrice(plot.price).replace(/^Rs\s*/, "")}
            </p>
          </div>
        </div>

        <Link href={`/plots/${plot.id}`} className="btn-secondary w-full justify-center px-4 py-2.5">
          View Details
        </Link>
      </div>
    </div>
  );
}
