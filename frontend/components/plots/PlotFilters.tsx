"use client";

import { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PLOT_TYPE_META } from "@/lib/utils";
import type { PlotFilters, PlotStatus, PlotType } from "@/types";

const STATUSES: { value: PlotStatus | ""; label: string }[] = [
  { value: "", label: "All Statuses" },
  { value: "AVAILABLE", label: "Available" },
  { value: "RESERVED", label: "Reserved" },
  { value: "UNDER_NEGOTIATION", label: "Under Negotiation" },
  { value: "SOLD", label: "Sold" },
];

const PLOT_TYPES: { value: PlotType | ""; label: string }[] = [
  { value: "", label: "All Types" },
  ...Object.entries(PLOT_TYPE_META).map(([value, meta]) => ({
    value: value as PlotType,
    label: `${meta.emoji} ${meta.label}`,
  })),
];

interface Props {
  filters: PlotFilters;
  onChange: (f: PlotFilters) => void;
}

export function PlotFiltersBar({ filters, onChange }: Props) {
  const [open, setOpen] = useState(false);

  const setField = (key: keyof PlotFilters, value: string | number | undefined) => {
    onChange({ ...filters, [key]: value });
  };

  const clear = () => onChange({});
  const hasFilters = Object.values(filters).some((value) => value !== "" && value !== undefined);

  return (
    <div className="app-shell-card mb-8 p-5 sm:p-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
        <div className="relative min-w-0 flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" />
          <input
            type="text"
            placeholder="Search plots by title, city, or locality"
            value={filters.search ?? ""}
            onChange={(e) => setField("search", e.target.value)}
            className="input-base pl-11"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {PLOT_TYPES.slice(1).map((type) => {
            const meta = PLOT_TYPE_META[type.value as PlotType];
            const active = filters.plotType === type.value;

            return (
              <button
                key={type.value}
                onClick={() => setField("plotType", active ? "" : (type.value as PlotType))}
                className="rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200"
                style={{
                  background: active ? meta.bg : "#ffffff",
                  color: active ? meta.color : "var(--text-secondary)",
                  borderColor: active ? `${meta.color}55` : "var(--border-soft)",
                }}
              >
                {type.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-2 xl:justify-end">
          <button
            onClick={() => setOpen((current) => !current)}
            className="btn-secondary px-4 py-2.5"
          >
            <SlidersHorizontal size={15} />
            Filters
          </button>

          {hasFilters && (
            <button
              onClick={clear}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-soft)] bg-[var(--surface-subtle)] px-4 py-2.5 text-sm font-semibold text-[var(--text-secondary)] transition-all duration-200 hover:shadow-sm"
            >
              <X size={15} />
              Clear
            </button>
          )}
        </div>
      </div>

      {open && (
        <div className="mt-5 border-t border-[var(--border-soft)] pt-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <div>
              <label className="muted-label mb-2 block">City</label>
              <input
                className="input-base"
                placeholder="Hyderabad"
                value={filters.city ?? ""}
                onChange={(e) => setField("city", e.target.value || undefined)}
              />
            </div>

            <div>
              <label className="muted-label mb-2 block">Locality</label>
              <input
                className="input-base"
                placeholder="Gachibowli"
                value={filters.locality ?? ""}
                onChange={(e) => setField("locality", e.target.value || undefined)}
              />
            </div>

            <div>
              <label className="muted-label mb-2 block">Status</label>
              <select
                className="input-base"
                value={filters.status ?? ""}
                onChange={(e) => setField("status", (e.target.value as PlotStatus | "") || undefined)}
              >
                {STATUSES.map((status) => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="muted-label mb-2 block">Type</label>
              <select
                className="input-base"
                value={filters.plotType ?? ""}
                onChange={(e) => setField("plotType", (e.target.value as PlotType | "") || undefined)}
              >
                {PLOT_TYPES.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="muted-label mb-2 block">Min Size</label>
              <input
                type="number"
                className="input-base"
                placeholder="1200"
                value={filters.minSize ?? ""}
                onChange={(e) => setField("minSize", e.target.value ? Number(e.target.value) : undefined)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
