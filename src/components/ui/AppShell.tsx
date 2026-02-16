import { TopBar } from "../ui/TopBar";
import { Tabs } from  "../ui/Tabs";

type TabKey = "dashboard" | "playground";

type AppShellProps = {
  activeTab: TabKey;
  setActiveTab: (t: TabKey) => void;
  globalQuestion: string;
  setGlobalQuestion: (v: string) => void;
  context: { scope: string; range: string; lastUpdated: string };
  children: React.ReactNode;
};

export function AppShell({
  activeTab,
  setActiveTab,
  globalQuestion,
  setGlobalQuestion,
  context,
  children,
}: AppShellProps) {
  return (
    <div className="min-h-screen w-full bg-slate-100 text-slate-900">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <TopBar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          globalQuestion={globalQuestion}
          setGlobalQuestion={setGlobalQuestion}
          context={context}
        />

        <div className="mt-6">
          <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
