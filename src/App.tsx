import { useMemo, useState } from "react";
import { AppShell } from "../src/components/ui/AppShell";
import { DashboardView } from "../src/components/dashboard/DashboardView";
import { PlaygroundView } from "../src/components/playground/PlaygroundView";
import { RevenueService } from "./components/services/RevenueService/RevenueService";
import { useRevenueController } from "./components/hooks/RevenueHook/useRevenueController";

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

  const revenueService = useMemo(() => new RevenueService(), []);
  const { 
    totalRevenue, 
    revenueTrend, 
    isLoading, 
    error, 
    getTotalRevenue,
    getRevenueTrend 
  } = useRevenueController(revenueService);

  return (
    <AppShell
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      globalQuestion={globalQuestion}
      setGlobalQuestion={setGlobalQuestion}
      context={context}
    >
      {activeTab === "dashboard" ? (
        <DashboardView 
          totalRevenue={totalRevenue} 
          revenueTrend={revenueTrend}
          isLoading={isLoading} 
          error={error} 
          getTotalRevenue={getTotalRevenue}
          getRevenueTrend={getRevenueTrend}
        />
      ) : (
        <PlaygroundView context={context} />
      )}
    </AppShell>
  );
}
