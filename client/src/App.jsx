import { useState } from "react";
import LeadForm from "./components/LeadForm.jsx";
import LeadList from "./components/LeadList.jsx";
import { LeadAPI } from "./api.js";

export default function App() {
  const [reloadKey, setReloadKey] = useState(0);

  const onCreate = async (payload) => {
    await LeadAPI.create(payload);
    setReloadKey((k) => k + 1);
  };

  return (
    <div className="min-h-screen">
      <header className="px-6 py-5">
        <h1 className="text-2xl font-semibold">Lead Management</h1>
        <p className="text-sm text-gray-600">
          {LeadAPI.__MODE === "mock"
            ? "Running in Mock Mode (localStorage)"
            : `Connected to API: ${LeadAPI.__BASE}`}
        </p>
      </header>
      <main className="max-w-5xl mx-auto px-4 pb-12 space-y-6">
        <LeadForm onSubmit={onCreate} />
        <div key={reloadKey}>
          <LeadList />
        </div>
      </main>
    </div>
  );
}
