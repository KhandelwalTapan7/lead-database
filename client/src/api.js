// client/src/api.js
const BASE = (import.meta.env.VITE_API_URL || "http://127.0.0.1:4000").replace(/\/+$/, "");

async function request(path, opts = {}) {
  const url = `${BASE}${path.startsWith("/") ? path : `/${path}`}`;

  try {
    const res = await fetch(url, {
      headers: { "Content-Type": "application/json", ...(opts.headers || {}) },
      ...opts,
    });

    let payload = null;
    try { payload = await res.clone().json(); } catch (_) {}

    if (!res.ok) {
      const msg = payload?.error || payload?.message || `${res.status} ${res.statusText}`;
      throw new Error(msg);
    }
    return payload ?? {};
  } catch (e) {
    throw new Error(e?.message || "Network error");
  }
}

export const LeadAPI = {
  list: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/api/leads${qs ? `?${qs}` : ""}`);
  },
  get: (id) => request(`/api/leads/${id}`),
  create: (data) => request(`/api/leads`, { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => request(`/api/leads/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  remove: (id) => request(`/api/leads/${id}`, { method: "DELETE" }),
  __BASE: BASE,
};
