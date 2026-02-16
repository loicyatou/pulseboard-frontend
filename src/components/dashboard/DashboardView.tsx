import { KpiRow } from  "../dashboard/KPIRow";
import { RevenueTrendsCard } from"../dashboard/RevenueTrendsCard";
import { AiInsightsCard } from "../dashboard/AIInsightsCard";
import { SegmentsTable } from"../dashboard/SegmentsTable";

export function DashboardView() {
  // dummy data only (no calculations)
  const kpis = [
    { label: "Revenue", value: "£273,460", delta: "+3.2%" },
    { label: "Profit", value: "£58,920", delta: "-1.8%" },
    { label: "Orders", value: "4,576", delta: "+4.5%" },
    { label: "Conversion Rate", value: "3.24%", delta: "+0.5%" },
  ] as const;

  const revenueSeries = [
    { name: "Mar 31", value: 8 },
    { name: "Apr 7", value: 14 },
    { name: "Apr 14", value: 16 },
    { name: "Apr 21", value: 22 },
  ];

  const bars = [
    { name: "Sun", value: 10 },
    { name: "Mon", value: 12 },
    { name: "Tue", value: 14 },
    { name: "Wed", value: 11 },
    { name: "Thu", value: 15 },
    { name: "Fri", value: 13 },
    { name: "Sat", value: 16 },
  ];

  const insights = [
    "Revenue increased by 3.2% over the last 30 days, driven primarily by Enterprise segment growth.",
    "Profit margin dipped slightly despite revenue growth, suggesting higher operational costs in the UK region.",
    "Enterprise orders increased week-on-week, becoming the largest contributor to total volume.",
  ];

  const segments = [
    { segment: "Enterprise", revenue: "£134,280", orders: "1,360", conv: "3.85%", delta: "+1.5%" },
    { segment: "UK Region", revenue: "£80,415", orders: "1,972", conv: "2.95%", delta: "-2.2%" },
    { segment: "Europe Region", revenue: "£58,320", orders: "938", conv: "3.62%", delta: "+1.8%" },
    { segment: "SMBs", revenue: "£50,445", orders: "306", conv: "2.14%", delta: "+0.7%" },
  ];

  return (
  <div className="space-y-6">
    {/* Header */}
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">
        Executive Revenue Dashboard
      </h1>
      <p className="mt-1 text-sm text-slate-500">
        Overview of key performance indicators with AI-powered insights.
      </p>
    </div>

    {/* KPIs FULL WIDTH */}
    <KpiRow items={kpis} />

    {/* Main content split */}
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6 items-start">
      <div className="space-y-6">
        <RevenueTrendsCard
          revenueSeries={revenueSeries}
          bars={bars}
        />

        <SegmentsTable rows={segments} />
      </div>

      <AiInsightsCard insights={insights} />
    </div>
  </div>
);

}
