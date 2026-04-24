"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";

interface Props {
  message?: string;
  onRetry?: () => void;
}

export function ErrorFallback({ message = "Something went wrong.", onRetry }: Props) {
  return (
    <div className="app-shell-card p-8 text-center">
      <div className="mb-4 flex justify-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--danger-soft)] text-[var(--danger)]">
          <AlertTriangle size={28} />
        </div>
      </div>
      <p className="mx-auto mb-5 max-w-md text-sm leading-6 text-[var(--text-secondary)]">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-secondary px-4 py-2.5">
          <RefreshCw size={14} />
          Retry
        </button>
      )}
    </div>
  );
}
