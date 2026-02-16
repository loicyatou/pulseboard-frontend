import { Card } from "../ui/Card";

export function KpiRow({
  items,
}: {
  items: readonly { label: string; value: string; delta: string }[];
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {items.map((kpi) => (
        <Card key={kpi.label} className="p-5">
          <div className="text-sm text-slate-500">{kpi.label}</div>
          <div className="mt-2 text-2xl font-semibold">{kpi.value}</div>
          <div className="mt-2 text-sm text-slate-500">{kpi.delta}</div>
        </Card>
      ))}
    </div>
  );
}
