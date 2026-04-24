"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import toast from "react-hot-toast";
import { createPlot, updatePlot } from "@/lib/services/plots";
import { PLOT_TYPE_META } from "@/lib/utils";
import type { CreatePlotPayload, Plot, PlotStatus, PlotType } from "@/types";

const STATUSES: PlotStatus[] = ["AVAILABLE", "RESERVED", "UNDER_NEGOTIATION", "SOLD"];
const PLOT_TYPES: PlotType[] = ["RESIDENTIAL", "COMMERCIAL", "OFFICE", "INDUSTRIAL", "AGRICULTURAL", "MIXED_USE"];
const FACINGS = ["East", "West", "North", "South", "North-East", "North-West", "South-East", "South-West"];

interface Props {
  plot?: Plot | null;
  onClose: () => void;
  onSaved: () => void;
}

const empty: CreatePlotPayload = {
  title: "",
  description: "",
  city: "",
  locality: "",
  address: "",
  sizeSqFt: 0,
  size: 0,
  sizeUnit: "sqft",
  price: 0,
  status: "AVAILABLE",
  plotType: "RESIDENTIAL",
  amenities: [],
  facing: "",
  plotNumber: "",
};

export function PlotFormModal({ plot, onClose, onSaved }: Props) {
  const [form, setForm] = useState<CreatePlotPayload>(empty);
  const [amenitiesText, setAmenitiesText] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (plot) {
      const sizeSqFt = plot.sizeSqFt || plot.size || 0;

      setForm({
        title: plot.title,
        description: plot.description ?? "",
        city: plot.city,
        locality: plot.locality,
        address: plot.address ?? "",
        sizeSqFt,
        size: sizeSqFt,
        sizeUnit: plot.sizeUnit ?? "sqft",
        price: plot.price,
        status: plot.status,
        plotType: plot.plotType ?? "RESIDENTIAL",
        amenities: plot.amenities ?? [],
        facing: plot.facing ?? "",
        plotNumber: plot.plotNumber ?? "",
      });
      setAmenitiesText((plot.amenities ?? []).join(", "));
      return;
    }

    setForm(empty);
    setAmenitiesText("");
  }, [plot]);

  const setField = (key: keyof CreatePlotPayload, value: string | number) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    const amenities = amenitiesText
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    const payload = { ...form, amenities, size: form.sizeSqFt };
    const res = plot ? await updatePlot(plot.id, payload) : await createPlot(payload);
    setLoading(false);

    if (res.success) {
      toast.success(plot ? "Plot updated." : "Plot created.");
      onSaved();
      return;
    }

    toast.error(res.error ?? "Failed to save plot");
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/20 p-4 backdrop-blur-sm">
      <div className="app-shell-card max-h-[90vh] w-full max-w-3xl overflow-y-auto">
        <div className="flex items-center justify-between border-b border-[var(--border-soft)] px-6 py-5">
          <div>
            <p className="section-kicker mb-1">Admin</p>
            <h2 className="text-xl font-semibold text-[var(--text-primary)]">
              {plot ? "Edit Plot" : "Create Plot"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-soft)] bg-white text-[var(--text-secondary)] transition-all duration-200 hover:shadow-md"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="muted-label mb-2 block">Plot Type</label>
            <div className="flex flex-wrap gap-2">
              {PLOT_TYPES.map((type) => {
                const meta = PLOT_TYPE_META[type];
                const active = form.plotType === type;

                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setField("plotType", type)}
                    className="rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200"
                    style={{
                      background: active ? meta.bg : "#ffffff",
                      color: active ? meta.color : "var(--text-secondary)",
                      borderColor: active ? `${meta.color}55` : "var(--border-soft)",
                    }}
                  >
                    {meta.emoji} {meta.label}
                  </button>
                );
              })}
            </div>
          </div>

          {[
            { label: "Title", key: "title", col: 2, req: true, placeholder: "Green Valley Corner Plot" },
            { label: "City", key: "city", col: 1, req: true, placeholder: "Hyderabad" },
            { label: "Locality", key: "locality", col: 1, req: true, placeholder: "Gachibowli" },
            { label: "Address", key: "address", col: 2, req: false, placeholder: "Road 12, near metro station" },
            { label: "Plot Number", key: "plotNumber", col: 1, req: false, placeholder: "P-102" },
          ].map(({ label, key, col, req, placeholder }) => (
            <div key={key} className={col === 2 ? "md:col-span-2" : ""}>
              <label className="muted-label mb-2 block">{label}</label>
              <input
                className="input-base"
                value={String((form as Record<string, unknown>)[key] ?? "")}
                onChange={(e) => setField(key as keyof CreatePlotPayload, e.target.value)}
                required={req}
                placeholder={placeholder}
              />
            </div>
          ))}

          <div>
            <label className="muted-label mb-2 block">Facing</label>
            <select className="input-base" value={form.facing} onChange={(e) => setField("facing", e.target.value)}>
              <option value="">Select facing</option>
              {FACINGS.map((facing) => (
                <option key={facing} value={facing}>
                  {facing}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="muted-label mb-2 block">Size (sqft)</label>
            <input
              type="number"
              className="input-base"
              value={form.sizeSqFt || ""}
              onChange={(e) => {
                const value = Number(e.target.value);
                setField("sizeSqFt", value);
                setField("size", value);
              }}
              required
              placeholder="2400"
            />
          </div>

          <div>
            <label className="muted-label mb-2 block">Price</label>
            <input
              type="number"
              className="input-base"
              value={form.price || ""}
              onChange={(e) => setField("price", Number(e.target.value))}
              required
              placeholder="8500000"
            />
          </div>

          <div>
            <label className="muted-label mb-2 block">Status</label>
            <select className="input-base" value={form.status} onChange={(e) => setField("status", e.target.value)}>
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status.replace(/_/g, " ")}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="muted-label mb-2 block">Description</label>
            <textarea
              rows={4}
              className="input-base resize-none"
              value={form.description}
              onChange={(e) => setField("description", e.target.value)}
              placeholder="Add a concise description of the plot, connectivity, and highlights."
            />
          </div>

          <div className="md:col-span-2">
            <label className="muted-label mb-2 block">Amenities</label>
            <input
              className="input-base"
              placeholder="Park, School, Metro, Clubhouse"
              value={amenitiesText}
              onChange={(e) => setAmenitiesText(e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-3 border-t border-[var(--border-soft)] pt-5 md:col-span-2">
            <button type="button" onClick={onClose} className="btn-secondary px-4 py-2.5">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary px-5 py-2.5">
              {loading ? "Saving..." : plot ? "Update Plot" : "Create Plot"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
