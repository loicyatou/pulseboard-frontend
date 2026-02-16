type TabKey = "dashboard" | "playground";

export function Tabs({
  activeTab,
  setActiveTab,
}: {
  activeTab: TabKey;
  setActiveTab: (t: TabKey) => void;
}) {
  return (
    <div className="inline-flex rounded-2xl bg-white border border-slate-200 p-1 shadow-sm">
      <button
        onClick={() => setActiveTab("dashboard")}
        className={[
          "px-4 h-9 rounded-xl text-sm transition",
          activeTab === "dashboard"
            ? "bg-slate-900 text-white"
            : "text-slate-600 hover:bg-slate-100",
        ].join(" ")}
      >
        Dashboard
      </button>

      <button
        onClick={() => setActiveTab("playground")}
        className={[
          "px-4 h-9 rounded-xl text-sm transition",
          activeTab === "playground"
            ? "bg-slate-900 text-white"
            : "text-slate-600 hover:bg-slate-100",
        ].join(" ")}
      >
        Playground
      </button>
    </div>
  );
}
