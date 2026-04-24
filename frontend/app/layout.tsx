import type { Metadata } from "next";
import { ToastProvider } from "@/components/ui/Toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "Plots Platform",
  description: "Real estate plots management platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body text-[var(--text-primary)]">
        {children}
        <ToastProvider />
      </body>
    </html>
  );
}
