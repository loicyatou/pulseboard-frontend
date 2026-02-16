import { Bell, Search, UserCircle2 } from "lucide-react";

type TabKey = "dashboard" | "playground";

type TopBarProps = {
  activeTab: TabKey;
  setActiveTab: (t: TabKey) => void;
  globalQuestion: string;
  setGlobalQuestion: (v: string) => void;
  context: { scope: string; range: string; lastUpdated: string };
};

export function TopBar({
  globalQuestion,
  setGlobalQuestion,
  context,
}: TopBarProps) {
  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-white/70 backdrop-blur border border-slate-200 p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-orange-500 flex items-center justify-center text-white font-semibold">
            P
          </div>
          <div>
            <div className="font-semibold leading-tight">PulseBoard AI</div>
            <div className="text-xs text-slate-500">
              {context.scope} · {context.range} · {context.lastUpdated}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-slate-600">
          <button className="h-9 w-9 rounded-xl hover:bg-slate-100 flex items-center justify-center">
            <Bell size={18} />
          </button>
          <button className="h-9 w-9 rounded-xl hover:bg-slate-100 flex items-center justify-center">
            <UserCircle2 size={20} />
          </button>
        </div>
      </div>

      {/* Prominent NLQ search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input
          value={globalQuestion}
          onChange={(e) => setGlobalQuestion(e.target.value)}
          placeholder='Ask a question… e.g. "Compare UK vs EU conversion last 90 days"'
          className="w-full h-12 rounded-2xl border border-slate-200 bg-white px-11 text-sm outline-none focus:ring-2 focus:ring-slate-200"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
          ⏎
        </div>
      </div>
    </div>
  );
}
