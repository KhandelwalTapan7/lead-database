import { useState } from "react";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  source: z.enum(["Website", "Referral", "Ads", "Event", "Other"]).default("Website"),
  status: z.enum(["New", "Contacted", "Qualified", "Won", "Lost"]).default("New"),
  notes: z.string().max(2000).optional()
});

export default function LeadForm({ onSubmit }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", source: "Website", status: "New", notes: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const res = schema.safeParse(form);
    if (!res.success) {
      const fieldErrors = Object.fromEntries(
        Object.entries(res.error.flatten().fieldErrors).map(([k, v]) => [k, v?.[0]])
      );
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    onSubmit(form);
    setForm({ name: "", email: "", phone: "", source: "Website", status: "New", notes: "" });
  };

  const Input = ({ label, name, ...rest }) => (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <input
        name={name}
        value={form[name] ?? ""}
        onChange={handleChange}
        className={`w-full rounded-lg border px-3 py-2 outline-none focus:ring ${errors[name] ? "border-red-500" : "border-gray-300"}`}
        {...rest}
      />
      {errors[name] && <p className="text-xs text-red-600 mt-1">{errors[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} className="space-y-4 p-4 bg-white rounded-2xl shadow">
      <div className="grid md:grid-cols-2 gap-4">
        <Input label="Name" name="name" placeholder="Jane Doe" />
        <Input label="Email" name="email" type="email" placeholder="jane@company.com" />
        <Input label="Phone" name="phone" placeholder="+91 90000 00000" />
        <div>
          <label className="block text-sm font-medium mb-1">Source</label>
          <select
            name="source"
            value={form.source}
            onChange={handleChange}
            className="w-full rounded-lg border px-3 py-2 outline-none focus:ring border-gray-300"
          >
            {["Website", "Referral", "Ads", "Event", "Other"].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full rounded-lg border px-3 py-2 outline-none focus:ring border-gray-300"
          >
            {["New", "Contacted", "Qualified", "Won", "Lost"].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Notes</label>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            rows={3}
            className="w-full rounded-lg border px-3 py-2 outline-none focus:ring border-gray-300"
            placeholder="Context or next steps…"
          />
        </div>
      </div>
      <div className="flex justify-end">
        <button className="rounded-xl px-4 py-2 bg-black text-white">Add Lead</button>
      </div>
    </form>
  );
}
