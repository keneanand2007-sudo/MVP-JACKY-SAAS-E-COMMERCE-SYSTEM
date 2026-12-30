import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { SearchInput } from './Input';
import { EmptyState, ErrorState, LoadingSkeleton } from './StateViews';

export interface Column<T> {
  key: string;
  header: string;
  sortable?: boolean;
  align?: 'left' | 'right' | 'center';
  sortValue?: (row: T) => string | number;
  render: (row: T) => React.ReactNode;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  keyField: keyof T;
  searchPlaceholder?: string;
  searchFilter?: (row: T, query: string) => boolean;
  filterOptions?: Array<{ label: string; value: string }>;
  filterMatch?: (row: T, filterValue: string) => boolean;
  onRowClick?: (row: T) => void;
  pageSize?: number;
  uiState?: 'ready' | 'loading' | 'empty' | 'error';
  onRetry?: () => void;
  toolbarExtra?: React.ReactNode;
  emptyTitle?: string;
  emptyDescription?: string;
}

export function DataTable<T>({
  data,
  columns,
  keyField,
  searchPlaceholder = 'Search records...',
  searchFilter,
  filterOptions,
  filterMatch,
  onRowClick,
  pageSize = 6,
  uiState = 'ready',
  onRetry,
  toolbarExtra,
  emptyTitle = 'No matching records',
  emptyDescription = 'Try adjusting your search query or clearing active filters.',
}: DataTableProps<T>) {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let rows = [...data];
    if (query.trim() && searchFilter) {
      const q = query.trim().toLowerCase();
      rows = rows.filter((r) => searchFilter(r, q));
    }
    if (activeFilter !== 'all' && filterMatch) {
      rows = rows.filter((r) => filterMatch(r, activeFilter));
    }
    if (sortKey) {
      const col = columns.find((c) => c.key === sortKey);
      if (col?.sortValue) {
        rows.sort((a, b) => {
          const av = col.sortValue!(a);
          const bv = col.sortValue!(b);
          if (av < bv) return sortDir === 'asc' ? -1 : 1;
          if (av > bv) return sortDir === 'asc' ? 1 : -1;
          return 0;
        });
      }
    }
    return rows;
  }, [data, query, activeFilter, sortKey, sortDir, columns, searchFilter, filterMatch]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  if (uiState === 'loading') return <LoadingSkeleton rows={5} variant="table" />;
  if (uiState === 'error') return <ErrorState onRetry={onRetry} />;

  return (
    <div className="bg-white border border-slate-200/90 rounded-xl shadow-[var(--shadow-xs)] overflow-hidden">
      {(searchFilter || filterOptions || toolbarExtra) && (
        <div className="p-3.5 border-b border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-50/50">
          <div className="flex items-center gap-2.5 flex-wrap flex-1">
            {searchFilter && (
              <SearchInput
                value={query}
                onChange={(v) => {
                  setQuery(v);
                  setPage(1);
                }}
                placeholder={searchPlaceholder}
                className="w-full sm:w-64"
              />
            )}
            {filterOptions && (
              <div className="flex items-center gap-1 flex-wrap">
                {filterOptions.map((opt) => {
                  const active = activeFilter === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setActiveFilter(opt.value);
                        setPage(1);
                      }}
                      className={[
                        'px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer border',
                        active
                          ? 'bg-accent text-white border-transparent'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50',
                      ].join(' ')}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          {toolbarExtra && <div className="flex items-center gap-2 shrink-0">{toolbarExtra}</div>}
        </div>
      )}

      {uiState === 'empty' || paginated.length === 0 ? (
        <div className="p-6">
          <EmptyState
            title={emptyTitle}
            description={emptyDescription}
            actionLabel={query || activeFilter !== 'all' ? 'Clear filters' : undefined}
            onAction={
              query || activeFilter !== 'all'
                ? () => {
                    setQuery('');
                    setActiveFilter('all');
                  }
                : undefined
            }
          />
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {columns.map((col) => (
                    <th
                      key={col.key}
                      className={[
                        'px-4 py-3 whitespace-nowrap',
                        col.align === 'right'
                          ? 'text-right'
                          : col.align === 'center'
                          ? 'text-center'
                          : 'text-left',
                      ].join(' ')}
                    >
                      {col.sortable ? (
                        <button
                          type="button"
                          onClick={() => toggleSort(col.key)}
                          className="inline-flex items-center gap-1 hover:text-slate-800 cursor-pointer"
                        >
                          <span>{col.header}</span>
                          {sortKey === col.key ? (
                            sortDir === 'asc' ? (
                              <ArrowUp className="w-3 h-3 text-accent" />
                            ) : (
                              <ArrowDown className="w-3 h-3 text-accent" />
                            )
                          ) : (
                            <ArrowUpDown className="w-3 h-3 text-slate-400" />
                          )}
                        </button>
                      ) : (
                        col.header
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {paginated.map((row) => (
                  <tr
                    key={String(row[keyField])}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    className={[
                      'transition-colors',
                      onRowClick ? 'hover:bg-slate-50/90 cursor-pointer' : 'hover:bg-slate-50/50',
                    ].join(' ')}
                  >
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={[
                          'px-4 py-3 text-slate-700 align-middle',
                          col.align === 'right'
                            ? 'text-right'
                            : col.align === 'center'
                            ? 'text-center'
                            : 'text-left',
                        ].join(' ')}
                      >
                        {col.render(row)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 bg-white">
            <span className="tabular-nums">
              Showing {(safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, filtered.length)} of{' '}
              {filtered.length}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                aria-label="Previous page"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <span className="px-2 font-medium text-slate-700 tabular-nums">
                {safePage} / {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                aria-label="Next page"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
