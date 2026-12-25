import Link from "next/link";
import type { ReactNode } from "react";

export interface Column<T> {
  header: string;
  cell: (row: T) => ReactNode;
}

export default function AdminTable<T extends { id: string }>({
  rows,
  columns,
  detailBase,
  empty,
}: {
  rows: T[];
  columns: Column<T>[];
  detailBase?: string;
  empty: ReactNode;
}) {
  if (!rows.length) return <>{empty}</>;
  return (
    <div className="overflow-x-auto rounded-md border border-seam">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="bg-card text-xs uppercase tracking-wide text-husk">
          <tr>
            {columns.map((c) => (
              <th key={c.header} className="px-4 py-3 font-semibold">
                {c.header}
              </th>
            ))}
            {detailBase && <th className="px-4 py-3" />}
          </tr>
        </thead>
        <tbody className="divide-y divide-seam">
          {rows.map((r) => (
            <tr key={r.id} className="align-top transition-colors hover:bg-card/40">
              {columns.map((c) => (
                <td key={c.header} className="px-4 py-3">
                  {c.cell(r)}
                </td>
              ))}
              {detailBase && (
                <td className="whitespace-nowrap px-4 py-3 text-right">
                  <Link
                    href={`${detailBase}/${r.id}`}
                    className="font-semibold text-tile hover:text-tile"
                  >
                    View →
                  </Link>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
