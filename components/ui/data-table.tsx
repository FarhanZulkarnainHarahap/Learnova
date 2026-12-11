import type { ReactNode } from "react";

export type Column<Row> = {
  key: string;
  header: string;
  cell: (row: Row) => ReactNode;
  align?: "left" | "right";
  /** Shown as the row title in the stacked (mobile) layout. */
  primary?: boolean;
};

/**
 * A real <table> from 768px; below that the same rows render as a stacked
 * list with label/value pairs, so nothing is cut off on small screens.
 *
 * Rendered flush inside a Panel (bleeds to its edges, no box of its own) so
 * the panel stays the only surface. It must be the panel's last child.
 */
export function DataTable<Row>({
  caption,
  columns,
  rows,
  rowKey,
  empty,
}: {
  caption: string;
  columns: Column<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
  empty: ReactNode;
}) {
  if (rows.length === 0) return <>{empty}</>;
  const primary = columns.find((column) => column.primary) ?? columns[0];
  const rest = columns.filter((column) => column !== primary);

  return (
    <>
      <div className="-mx-5 -mb-5 hidden overflow-x-auto rounded-b-lg border-t border-line sm:-mx-6 sm:-mb-6 md:block">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-surface-sunken text-[0.8125rem] text-ink-muted">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={`px-4 py-2.5 font-semibold whitespace-nowrap first:pl-6 last:pr-6 ${column.align === "right" ? "text-right" : ""}`}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((row) => (
              <tr key={rowKey(row)} className="transition-colors duration-(--dur-fast) hover:bg-desk/70">
                {columns.map((column) =>
                  column === primary ? (
                    <th key={column.key} scope="row" className="px-4 py-3 pl-6 font-semibold text-ink">
                      {column.cell(row)}
                    </th>
                  ) : (
                    <td
                      key={column.key}
                      className={`px-4 py-3 text-ink-muted last:pr-6 ${column.align === "right" ? "tabular text-right" : ""}`}
                    >
                      {column.cell(row)}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul aria-label={caption} className="-mx-5 -mb-5 divide-y divide-line border-t border-line sm:-mx-6 sm:-mb-6 md:hidden">
        {rows.map((row) => (
          <li key={rowKey(row)} className="px-5 py-3.5 sm:px-6">
            <div className="font-semibold text-ink">{primary.cell(row)}</div>
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
              {rest.map((column) => (
                <div key={column.key} className="contents">
                  <dt className="text-ink-subtle">{column.header}</dt>
                  <dd className="min-w-0 text-ink-muted [overflow-wrap:anywhere]">{column.cell(row)}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}
