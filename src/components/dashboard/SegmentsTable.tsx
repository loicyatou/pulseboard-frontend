import { Card } from "../ui/Card";

export function SegmentsTable({
  rows,
}: {
  rows: { segment: string; revenue: string; orders: string; conv: string; delta: string }[];
}) {
  return (
    <Card className="p-6">
      <div className="text-lg font-semibold">Top Performing Segments</div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-slate-500">
            <tr className="border-b border-slate-200">
              <th className="text-left font-medium py-3">Segment</th>
              <th className="text-left font-medium py-3">Revenue</th>
              <th className="text-left font-medium py-3">Orders</th>
              <th className="text-left font-medium py-3">Conv. Rate</th>
              <th className="text-right font-medium py-3">Δ</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.segment} className="border-b border-slate-100">
                <td className="py-3">{r.segment}</td>
                <td className="py-3">{r.revenue}</td>
                <td className="py-3">{r.orders}</td>
                <td className="py-3">{r.conv}</td>
                <td className="py-3 text-right text-slate-600">{r.delta}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
