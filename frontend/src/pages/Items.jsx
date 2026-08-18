import React, { useEffect } from "react";
import { useData } from "../state/DataContext";
import { Link, useSearchParams } from "react-router-dom";
import { List } from "react-window";

function Row({ index, items, style }) {
  const item = items[index];
  return (
    <div style={style} className="flex items-center px-2">
      <Link
        to={`/items/${item.id}`}
        className="text-blue-600 hover:text-blue-800 hover:underline truncate"
      >
        {item.name}
      </Link>
    </div>
  );
}

function ItemsSkeleton({ rows = 8 }) {
  return (
    <div
      className="flex flex-col gap-2 py-1 animate-pulse"
      aria-busy="true"
      aria-label="Loading items"
    >
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-8.75 flex items-center px-2">
          <div
            className="h-3.5 rounded bg-gray-200"
            style={{ width: `${55 + (i % 4) * 10}%` }}
          />
        </div>
      ))}
    </div>
  );
}

function Items() {
  const { items, fetchItems } = useData();
  const [searchParams, setSearchParams] = useSearchParams();

  const q = searchParams.get("q") || "";
  const page = Math.max(parseInt(searchParams.get("page"), 10) || 1, 1);
  const limit = Math.max(parseInt(searchParams.get("limit"), 10) || 10, 1);

  useEffect(() => {
    const controller = new AbortController();

    fetchItems(q, page, limit, controller.signal).catch((error) => {
      if (error.name !== "AbortError") console.error(error);
    });

    return () => controller.abort();
  }, [fetchItems, q, page, limit]);

  const totalPages = items?.pagination?.totalPages ?? 0;

  const goToPage = (newPage) => {
    const clamped = Math.min(Math.max(newPage, 1), totalPages || 1);
    setSearchParams({
      ...(q ? { q } : {}),
      page: String(clamped),
      limit: String(limit),
    });
  };

  const changePageSize = (e) => {
    setSearchParams({
      ...(q ? { q } : {}),
      page: "1",
      limit: e.target.value,
    });
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <input
        value={q}
        placeholder="Search..."
        onChange={(e) => {
          setSearchParams({
            ...(e.target.value ? { q: e.target.value } : {}),
            page: "1",
            limit: String(limit),
          });
        }}
        className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {!items ? (
        <ItemsSkeleton />
      ) : !items.data.length ? (
        <p className="text-gray-500 text-sm py-4">No items found.</p>
      ) : (
        <div className="h-100 w-full border border-gray-100 rounded-md">
          <List
            rowComponent={Row}
            rowCount={items.data.length}
            rowHeight={35}
            rowProps={{ items: items.data }}
          />
        </div>
      )}

      <div className="flex items-center justify-center gap-3 mt-4">
        <button
          disabled={!items || page <= 1}
          onClick={() => goToPage(page - 1)}
          className="px-3 py-1.5 text-sm rounded-md border border-gray-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
        >
          Previous
        </button>

        <span className="text-sm text-gray-600">
          Page {page} of {totalPages}
        </span>

        <button
          disabled={!items || page >= totalPages}
          onClick={() => goToPage(page + 1)}
          className="px-3 py-1.5 text-sm rounded-md border border-gray-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
        >
          Next
        </button>
        <div className="flex gap-4 items-center">
          <span className="text-sm text-gray-600">Size</span>
          <select
            value={limit}
            onChange={changePageSize}
            className="border border-gray-300 rounded-md px-2 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
        </div>
      </div>

      <p className="text-center text-xs text-gray-400 mt-3">
        Total: {items ? items.pagination.total : "—"}
      </p>
    </div>
  );
}

export default Items;
