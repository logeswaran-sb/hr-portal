import ProgressBar from "./ProgressBar";
import type { Goal } from "../../api/performance.mock";

export default function GoalCard({ goal }: { goal: Goal }) {
  return (
    <div className="rounded-xl border dark:border-slate-800 p-4 bg-white dark:bg-slate-900 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="font-medium">{goal.title}</div>
          {goal.description && <div className="text-sm text-muted">{goal.description}</div>}
        </div>
        <div className="text-xs text-muted">Due {new Date(goal.due).toLocaleDateString()}</div>
      </div>
        <div className="mt-3">
          <ProgressBar value={goal.progress} />
          <div className="text-xs text-muted mt-1">{goal.progress}%</div>
        </div>
    </div>
  );
}
