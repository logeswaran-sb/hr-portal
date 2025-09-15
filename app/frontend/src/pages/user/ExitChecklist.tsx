import { checklist } from "../../api/exit.mock";

export default function ExitChecklist() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Exit — My Exit Checklist</h1>
      <div className="card space-y-2">
        {checklist.map((i: { id: string; label: string; done: boolean }) => (
          <label key={i.id} className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={i.done} readOnly />
            {i.label}
          </label>
        ))}
      </div>
    </div>
  );
}
