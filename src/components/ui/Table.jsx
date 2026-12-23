import { cn } from '../../lib/cn'

/**
 * Responsive data table — horizontal scroll on desktop/tablet,
 * transforms into stacked cards on mobile via the `card` render.
 */
export function DataTable({ columns, rows, keyField = 'id', onRowClick, empty, mobileCard }) {
  if (!rows?.length && empty) return empty
  return (
    <>
      {/* Table (sm and up) */}
      <div className="hidden overflow-x-auto scrollbar-thin sm:block">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs uppercase tracking-wide text-ink-soft">
              {columns.map((c) => (
                <th key={c.key} className={cn('px-4 py-3 font-semibold', c.className)}>
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row[keyField]}
                onClick={() => onRowClick?.(row)}
                className={cn(
                  'border-b border-line/70 transition last:border-0',
                  onRowClick && 'cursor-pointer hover:bg-canvas',
                )}
              >
                {columns.map((c) => (
                  <td key={c.key} className={cn('px-4 py-3 align-middle text-ink', c.cellClassName)}>
                    {c.render ? c.render(row) : row[c.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Cards (mobile) */}
      <div className="flex flex-col gap-3 sm:hidden">
        {rows.map((row) =>
          mobileCard ? (
            <div key={row[keyField]} onClick={() => onRowClick?.(row)}>
              {mobileCard(row)}
            </div>
          ) : (
            <div
              key={row[keyField]}
              onClick={() => onRowClick?.(row)}
              className="card p-3.5"
            >
              {columns.map((c) => (
                <div key={c.key} className="flex justify-between gap-3 py-1 text-sm">
                  <span className="text-ink-soft">{c.header}</span>
                  <span className="text-right font-medium text-ink">
                    {c.render ? c.render(row) : row[c.key]}
                  </span>
                </div>
              ))}
            </div>
          ),
        )}
      </div>
    </>
  )
}
