import type { EnquiryStatus, PlotStatus, PlotType } from "@/types";

export function formatPrice(price: number): string {
  if (!price) return "Price on request";
  if (price >= 10_000_000) return `Rs ${(price / 10_000_000).toFixed(2)} Cr`;
  if (price >= 100_000) return `Rs ${(price / 100_000).toFixed(2)} L`;
  return `Rs ${price.toLocaleString("en-IN")}`;
}

export function statusColor(status: PlotStatus): { bg: string; text: string } {
  switch (status) {
    case "AVAILABLE":
      return { bg: "#dcfce7", text: "#166534" };
    case "SOLD":
      return { bg: "#fee2e2", text: "#b91c1c" };
    case "RESERVED":
      return { bg: "#ffedd5", text: "#c2410c" };
    case "UNDER_NEGOTIATION":
      return { bg: "#dbeafe", text: "#1d4ed8" };
    default:
      return { bg: "#e5e7eb", text: "#4b5563" };
  }
}

export function statusLabel(status: PlotStatus): string {
  return status.replace(/_/g, " ");
}

export const PLOT_TYPE_META: Record<PlotType, { label: string; emoji: string; color: string; bg: string }> = {
  RESIDENTIAL: { label: "Residential", emoji: "R", color: "#166534", bg: "#f0fdf4" },
  COMMERCIAL: { label: "Commercial", emoji: "C", color: "#1d4ed8", bg: "#eff6ff" },
  OFFICE: { label: "Office", emoji: "O", color: "#0369a1", bg: "#e0f2fe" },
  INDUSTRIAL: { label: "Industrial", emoji: "I", color: "#b45309", bg: "#fef3c7" },
  AGRICULTURAL: { label: "Agricultural", emoji: "A", color: "#15803d", bg: "#dcfce7" },
  MIXED_USE: { label: "Mixed Use", emoji: "M", color: "#475569", bg: "#f1f5f9" },
};

export function plotTypeLabel(type: PlotType): string {
  return PLOT_TYPE_META[type]?.label ?? type;
}

export function plotTypeColor(type: PlotType): { bg: string; color: string } {
  const meta = PLOT_TYPE_META[type];
  return { bg: meta?.bg ?? "#f3f4f6", color: meta?.color ?? "#6b7280" };
}

export function enquiryStatusColor(status: EnquiryStatus): { bg: string; text: string } {
  switch (status) {
    case "NEW":
      return { bg: "#dbeafe", text: "#1d4ed8" };
    case "IN_PROGRESS":
      return { bg: "#ffedd5", text: "#c2410c" };
    case "CONTACTED":
      return { bg: "#dcfce7", text: "#166534" };
    case "CLOSED":
      return { bg: "#e5e7eb", text: "#4b5563" };
    default:
      return { bg: "#e5e7eb", text: "#4b5563" };
  }
}

export function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 30) return `${days}d ago`;

  return date.toLocaleDateString("en-IN");
}

export function getUserIdFromToken(token: string): string | null {
  try {
    const payload = token.split(".")[1];
    const decoded = JSON.parse(atob(payload));
    return decoded.userId ?? decoded.sub ?? null;
  } catch {
    return null;
  }
}
