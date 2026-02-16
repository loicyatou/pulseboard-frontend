import { CopilotInput } from  "../playground/CopilotInput";
import { ChatPanel } from "../playground/ChatPanel";

type PlaygroundViewProps = {
  context: { scope: string; range: string; lastUpdated: string };
};

export function PlaygroundView({ context }: PlaygroundViewProps) {
  // dummy transcript
  const messages = [
    { role: "assistant" as const, text: "Ask me anything about your dashboard data." },
    { role: "user" as const, text: "Why did EU revenue drop last month?" },
    { role: "assistant" as const, text: "Dummy answer: EU revenue declined mainly due to lower Enterprise conversions." },
  ];

 return (
  <div className="space-y-6">
    {/* Header full width */}
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Playground</h1>
      <p className="mt-1 text-sm text-slate-500">
        Natural language analytics (dummy). Context: {context.scope} · {context.range}
      </p>
    </div>

    {/* Split content below header */}
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6 items-start">
      <div className="space-y-6">
        <CopilotInput />
        <ChatPanel messages={messages} />
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm h-fit">
        <div className="text-lg font-semibold">Examples</div>
        <div className="mt-3 space-y-2 text-sm text-slate-600">
          <div>“Compare UK vs EU conversion last 90 days”</div>
          <div>“Show churn drivers for Enterprise”</div>
          <div>“Summarise the biggest movers this month”</div>
        </div>
      </div>
    </div>
  </div>
);
}
