import { useState } from "react";
import Badge from "./Badge.jsx";
import { LeadAPI } from "../api.js";

export default function LeadRow({ lead, onDelete, onUpdated }) {
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  // local editable copy
  const [form, setForm] = useState({
    name: lead.name || "",
    email: lead.email || "",
    phone: lead.phone || "",
    status: lead.status || "New",
    source: lead.source || "Website",
    notes: lead.notes || "",
  });

  const change = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const save = async () => {
    setErr("");
    setSaving(true);
    try {
      await LeadAPI.update(lead._id, form);
      setIsEditing(false);
      onUpdated && onUpdated(); // ask parent to refetch list
    } catch (e) {
      console.error(e);
      setErr(e?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  const cancel = () => {
    // revert edits
    setForm({
      name: lead.name || "",
      email: lead.email || "",
      phone: lead.phone || "",
      status: lead.status || "New",
      source: lead.source || "Website",
      notes: lead.notes || "",
    });
    setIsEditing(false);
    setErr("");
  };

  if (isEditing) {
    return (
      <tr className="border-b align-top">
        <td className="px-3 py-2">
          <input
            className="border rounded px-2 py-1 w-full"
            value={form.name}
            onChange={(e) => change("name", e.target.value)}
          />
        </td>
        <td className="px-3 py-2">
          <input
            className="border rounded px-2 py-1 w-full"
            value={form.email}
            onChange={(e) => change("email", e.target.value)}
          />
        </td>
        <td className="px-3 py-2">
          <input
            className="border rounded px-2 py-1 w-full"
            value={form.phone}
            onChange={(e) => change("phone", e.target.value)}
          />
        </td>
        <td className="px-3 py-2">
          <select
            className="border rounded px-2 py-1 w-full"
            value={form.status}
            onChange={(e) => change("status", e.target.value)}
          >
            {["New", "Contacted", "Qualified", "Won", "Lost"].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </td>
        <td className="px-3 py-2">
          <select
            className="border rounded px-2 py-1 w-full"
            value={form.source}
            onChange={(e) => change("source", e.target.value)}
          >
            {["Website", "Referral", "Ads", "Event", "Other"].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </td>
        <td className="px-3 py-2 text-right space-x-2">
          {err && (
            <div className="text-xs text-red-600 mb-2 text-left">{err}</div>
          )}
          <button
            disabled={saving}
            onClick={save}
            className={`text-sm px-3 py-1 rounded text-white ${saving ? "bg-gray-400" : "bg-black"}`}
            title="Save"
          >
            {saving ? "Saving…" : "Save"}
          </button>
          <button
            disabled={saving}
            onClick={cancel}
            className="text-sm px-3 py-1 rounded border"
            title="Cancel"
          >
            Cancel
          </button>
        </td>
      </tr>
    );
  }

  // read-only row
  return (
    <tr className="border-b last:border-none">
      <td className="px-3 py-2">{lead.name}</td>
      <td className="px-3 py-2">{lead.email}</td>
      <td className="px-3 py-2">{lead.phone || "-"}</td>
      <td className="px-3 py-2"><Badge>{lead.status}</Badge></td>
      <td className="px-3 py-2">{lead.source}</td>
      <td className="px-3 py-2 text-right space-x-2">
        <button
          onClick={() => setIsEditing(true)}
          className="text-sm underline"
          title="Edit"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete && onDelete(lead._id)}
          className="text-sm text-red-600 underline"
          title="Delete"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}
