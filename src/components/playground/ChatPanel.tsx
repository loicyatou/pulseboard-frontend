import { Card } from  "../ui/Card";

export function ChatPanel({
  messages,
}: {
  messages: { role: "user" | "assistant"; text: string }[];
}) {
  return (
    <Card className="p-6">
      <div className="text-lg font-semibold">Conversation</div>

      <div className="mt-4 space-y-3">
        {messages.map((m, i) => (
          <div
            key={i}
            className={[
              "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
              m.role === "user"
                ? "ml-auto bg-slate-900 text-white"
                : "bg-slate-100 text-slate-800",
            ].join(" ")}
          >
            {m.text}
          </div>
        ))}
      </div>
    </Card>
  );
}
