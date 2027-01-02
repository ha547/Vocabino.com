import React, { useState } from "react";

export const CATALOGUE_PAGE_SIZE = 24;

export function useCataloguePage<T>(items: readonly T[], pageSize = CATALOGUE_PAGE_SIZE) {
  const [requestedPage, setPage] = useState(1);
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const page = Math.min(Math.max(1, requestedPage), pageCount);
  const start = (page - 1) * pageSize;
  return {
    page, pageCount, pageSize, count: items.length, setPage,
    visible: items.slice(start, start + pageSize),
  };
}

export function CataloguePagination({ page, pageCount, count, pageSize = CATALOGUE_PAGE_SIZE, setPage }: {
  page: number; pageCount: number; count: number; pageSize?: number; setPage: (page: number) => void;
}) {
  if (pageCount <= 1) return null;
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, count);
  return (
    <nav aria-label="Catalogue pagination" className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700">
      <span>Showing {start}–{end} of {count}</span>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" disabled={page === 1} onClick={() => setPage(page - 1)}
          className="rounded-lg border px-3 py-2 font-semibold disabled:opacity-40">Previous</button>
        <label className="flex items-center gap-2">Page
          <select aria-label="Catalogue page" value={page} onChange={event => setPage(Number(event.target.value))}
            className="rounded-lg border bg-white px-2 py-2">
            {Array.from({ length: pageCount }, (_, index) => <option key={index + 1} value={index + 1}>{index + 1}</option>)}
          </select>
          of {pageCount}
        </label>
        <button type="button" disabled={page === pageCount} onClick={() => setPage(page + 1)}
          className="rounded-lg border px-3 py-2 font-semibold disabled:opacity-40">Next</button>
      </div>
    </nav>
  );
}
