"use client";

import { Toaster } from "react-hot-toast";

export function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "#ffffff",
          border: "1px solid #e5e7eb",
          color: "#111827",
          fontFamily: "var(--font-body)",
          fontSize: "14px",
          boxShadow: "0 12px 28px rgba(15, 23, 42, 0.12)",
        },
        success: {
          iconTheme: { primary: "#16a34a", secondary: "#ffffff" },
        },
        error: {
          iconTheme: { primary: "#dc2626", secondary: "#ffffff" },
        },
      }}
    />
  );
}
