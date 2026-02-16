import { Card } from "../ui/Card";

export function AiInsightsCard({ insights }: { insights: string[] }) {
  return (
    <Card className="p-6 h-fit">
      <div className="text-lg font-semibold">AI Insights</div>
      <div className="text-sm text-slate-500 mt-1">
        Smart summaries of your data (dummy for now).
      </div>

      <div className="mt-5 space-y-4">
        {insights.map((x, i) => (
          <div key={i} className="flex gap-3">
            <div className="mt-1 h-2 w-2 rounded-full bg-slate-900" />
            <p className="text-sm text-slate-700 leading-relaxed">{x}</p>
          </div>
        ))}
      </div>

      <button className="mt-6 w-full h-11 rounded-2xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800">
        Generate Insight
      </button>
    </Card>
  );
}
