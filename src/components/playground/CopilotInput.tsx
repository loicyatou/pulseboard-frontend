import { useState } from "react";

export function CopilotInput() {
  const [q, setQ] = useState("");

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="text-sm text-slate-500">
        Ask a question about your data (dummy)
      </div>

      <div className="mt-3 flex gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder='e.g. "Compare UK vs EU revenue last 30 days"'
          className="flex-1 h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:ring-2 focus:ring-slate-200"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              // dummy: no processing yet
              setQ("");
            }
          }}
        />
        <button
          onClick={() => setQ("")}
          className="h-12 px-5 rounded-2xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800"
        >
          Send
        </button>
      </div>

      <div className="mt-3 text-xs text-slate-400">
        Tip: later this will call your .NET API (NLQ → filters + explanation).
      </div>
    </div>
  );
}
