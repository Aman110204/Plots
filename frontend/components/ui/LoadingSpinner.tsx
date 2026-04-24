export function LoadingSpinner({ size = 24 }: { size?: number }) {
  return (
    <div
      className="rounded-full border-2 border-slate-200"
      style={{
        width: size,
        height: size,
        borderTopColor: "var(--accent-primary)",
        animation: "spin 0.7s linear infinite",
      }}
    />
  );
}

export function PageLoader({ message = "Loading..." }: { message?: string }) {
  return (
    <div className="app-shell-card flex min-h-[280px] flex-col items-center justify-center gap-4 p-8">
      <LoadingSpinner size={36} />
      <p className="text-sm text-[var(--text-secondary)]">{message}</p>
    </div>
  );
}
