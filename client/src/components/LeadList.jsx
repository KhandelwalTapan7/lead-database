import { useEffect, useState } from "react";
import { LeadAPI } from "../api.js";
import LeadRow from "./LeadRow.jsx";

export default function LeadList() {
  // table data
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const limit = 10;

  // ui state
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // filters
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");

  const load = async (over = {}) => {
    setLoading(true);
    setError("");
    try {
      const params = {
        page,
        limit,
        q,
        status,
        ...over, // allow overrides (e.g. when resetting or changing page)
      };

      const res = await LeadAPI.list(params);

      // DEBUG: inspect what the API sent back
      console.log("📡 LeadAPI.list response:", res);

      setItems(Array.isArray(res?.items) ? res.items : []);
      setTotal(Number(res?.total ?? 0));
      if (res?.page) setPage(Number(res.page));
    } catch (err) {
      console.error("Failed to load leads:", err);
      setError(err?.message || "Failed to load leads");
      setItems([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  // initial load
  useEffect(() => {
    load({ page: 1 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSearch = (e) => {
    e.preventDefault();
    setPage(1);
    load({ page: 1, q, status });
  };

  const resetFilters = () => {
    setQ("");
    setStatus("");
    setPage(1);
    load({ page: 1, q: "", status: "" });
  };

  const onDelete = async (id) => {
    try {
      await LeadAPI.remove(id);
      // if the last item on this page was deleted, go back a page (if possible)
      const nextPage = items.length === 1 && page > 1 ? page - 1 : page;
      setPage(nextPage);
      load({ page: nextPage });
    } catch (err) {
      console.error("Delete failed:", err);
      setError(err?.message || "Delete failed");
    }
  };

  const totalPages = Math.max(1, Math.ceil(total / limit));
  const canPrev = page > 1;
  const canNext = page < totalPages;

  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <form onSubmit={onSearch} className="flex flex-wrap gap-2 mb-3 items-center">
        <input
          className="border px-3 py-2 rounded-lg flex-1 min-w-[200px]"
          placeholder="Search name/email/phone"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select
          className="border px-3 py-2 rounded-lg"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All Status</option>
          {["New", "Contacted", "Qualified", "Won", "Lost"].map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        <button type="submit" className="px-4 py-2 bg-black text-white rounded-xl">
          Filter
        </button>
        <button
          type="button"
          onClick={resetFilters}
          className="px-3 py-2 border rounded-xl"
        >
          Reset
        </button>
      </form>

      {error && (
        <div className="mb-3 text-sm bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2">
          {error}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="px-3 py-2">Name</th>
              <th className="px-3 py-2">Email</th>
              <th className="px-3 py-2">Phone</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Source</th>
              <th className="px-3 py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td className="px-3 py-8 text-center" colSpan="6">Loading…</td>
              </tr>
            ) : items.length ? (
              items.map((lead) => (
                <LeadRow
                  key={lead._id}
                  lead={lead}
                  onDelete={onDelete}
                  onUpdated={() => load()}  // refresh list after inline save
                />
              ))
            ) : (
              <tr>
                <td className="px-3 py-8 text-center" colSpan="6">No leads found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-3 text-sm">
        <div>
          Page <span className="font-medium">{page}</span> of{" "}
          <span className="font-medium">{totalPages}</span> •{" "}
          <span className="font-medium">{total}</span> total
        </div>
        <div className="space-x-2">
          <button
            type="button"
            disabled={!canPrev}
            onClick={() => { const next = page - 1; setPage(next); load({ page: next }); }}
            className={`px-3 py-1 rounded border ${!canPrev ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            Prev
          </button>
          <button
            type="button"
            disabled={!canNext}
            onClick={() => { const next = page + 1; setPage(next); load({ page: next }); }}
            className={`px-3 py-1 rounded border ${!canNext ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
