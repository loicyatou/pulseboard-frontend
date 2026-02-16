import { Card } from "../ui/Card";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

export function RevenueTrendsCard({
  revenueSeries,
  bars,
}: {
  revenueSeries: { name: string; value: number }[];
  bars: { name: string; value: number }[];
}) {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-lg font-semibold">Revenue Trends</div>
          <div className="text-sm text-slate-500">Last 30 days</div>
        </div>

        <button className="h-9 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-sm">
          + Compare
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenueSeries}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="value" strokeWidth={3} dot />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={bars}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="value" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Card>
  );
}
