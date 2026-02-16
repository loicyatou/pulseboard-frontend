import { useMemo, useState } from "react";
import { AppShell } from "../src/components/ui/AppShell"
import { DashboardView } from "../src/components/dashboard/DashboardView"
import { PlaygroundView } from "../src/components/playground/PlaygroundView"

type TabKey = "dashboard" | "playground";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>("dashboard");

  // dummy: the "global" question input in the top bar (prominent)
  const [globalQuestion, setGlobalQuestion] = useState("");

  // dummy: shared context the playground could also read later
  const context = useMemo(() => {
    return {
      scope: "UK",
      range: "Last 30 days",
      lastUpdated: "Just now",
    };
  }, []);

  return (
    <AppShell
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      globalQuestion={globalQuestion}
      setGlobalQuestion={setGlobalQuestion}
      context={context}
    >
      {activeTab === "dashboard" ? (
        <DashboardView />
      ) : (
        <PlaygroundView context={context} />
      )}
    </AppShell>
  );
}
