"use client";

import type { ReactNode } from "react";

interface Column<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  width?: string;
}

interface Props<T> {
  columns: Column<T>[];
  data: T[];
  keyFn: (row: T) => string;
  emptyMessage?: string;
}

export function AdminTable<T>({ columns, data, keyFn, emptyMessage = "No data found." }: Props<T>) {
  if (data.length === 0) {
    return (
      <div className="app-shell-card p-10 text-center">
        <p className="text-sm text-[var(--text-secondary)]">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="app-shell-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[var(--surface-subtle)]">
            <tr className="border-b border-[var(--border-soft)]">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)]"
                  style={{ width: col.width }}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr
                key={keyFn(row)}
                className="transition-colors duration-200 hover:bg-slate-50"
                style={{ borderBottom: i < data.length - 1 ? "1px solid var(--border-soft)" : "none" }}
              >
                {columns.map((col) => (
                  <td key={col.key} className="px-5 py-4 text-sm text-[var(--text-secondary)]">
                    {col.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
