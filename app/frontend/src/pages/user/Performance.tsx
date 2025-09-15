import { useMemo, useState } from "react";
import ReviewTable from "../../components/perf/ReviewTable";
import StatusPill from "../../components/perf/StatusPill";
import ProgressBar from "../../components/perf/ProgressBar";
import GoalCard from "../../components/perf/GoalCard";
import { CURRENT_REVIEW, PAST_REVIEWS, GOALS } from "../../api/performance.mock";
import { ChevronDown } from "lucide-react";

export default function Performance() {
  const [selectedId, setSelectedId] = useState(CURRENT_REVIEW.id);
  const selected = useMemo(() => {
    return [CURRENT_REVIEW, ...PAST_REVIEWS].find(r => r.id === selectedId) || CURRENT_REVIEW;
  }, [selectedId]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">Performance — My Reviews</h1>
          <div className="text-sm text-muted">Reviewer: {selected.reviewer}</div>
        </div>
        {/* Period selector */}
        <div className="relative">
          <select className="input pr-8" value={selectedId} onChange={e => setSelectedId(e.target.value)}>
            {[CURRENT_REVIEW, ...PAST_REVIEWS].map(r => (
              <option key={r.id} value={r.id}>{r.period}</option>
            ))}
          </select>
          <ChevronDown className="h-4 w-4 absolute right-2 top-2.5 pointer-events-none text-muted" />
        </div>
      </div>

      {/* Overview cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="card">
          <div className="text-sm text-muted">Overall Rating</div>
          <div className="mt-1 text-2xl font-semibold">{selected.overall.rating} <span className="text-base text-muted">({selected.overall.score}/{selected.overall.outOf})</span></div>
          {selected.overall.summary && <div className="text-sm text-muted mt-2">{selected.overall.summary}</div>}
        </div>
        <div className="card">
          <div className="text-sm text-muted">Period Progress</div>
          <div className="mt-2"><ProgressBar value={selected.progress} /></div>
          <div className="text-xs text-muted mt-1">{selected.progress}% of goals complete</div>
        </div>
        <div className="card">
          <div className="text-sm text-muted mb-2">Statuses</div>
          <div className="flex items-center gap-2 flex-wrap">
            <StatusPill value="Not Met" />
            <StatusPill value="Met" />
            <StatusPill value="Exceeded" />
          </div>
          <div className="text-xs text-muted mt-2">Legend</div>
        </div>
      </div>

      {/* Topics table */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-medium">Topics & Manager Remarks</h2>
        </div>
        <ReviewTable rows={selected.topics} />
      </section>

      {/* Goals */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-medium">Goals</h2>
          <button className="btn ghost text-sm" disabled>+ New Goal (soon)</button>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {GOALS.map(g => <GoalCard key={g.id} goal={g} />)}
        </div>
      </section>

      {/* History */}
      <section className="space-y-3">
        <h2 className="font-medium">Review History</h2>
        <div className="overflow-x-auto rounded-xl border dark:border-slate-800">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 dark:bg-slate-800/60">
              <tr>
                <th className="text-left px-4 py-2 font-medium">Period</th>
                <th className="text-left px-4 py-2 font-medium">Reviewer</th>
                <th className="text-left px-4 py-2 font-medium">Overall</th>
                <th className="text-left px-4 py-2 font-medium">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-slate-800">
              {[...PAST_REVIEWS].map(r => (
                <tr key={r.id}>
                  <td className="px-4 py-2">{r.period}</td>
                  <td className="px-4 py-2">{r.reviewer}</td>
                  <td className="px-4 py-2">
                    <span className="font-medium">{r.overall.rating}</span>
                    <span className="text-muted"> ({r.overall.score}/{r.overall.outOf})</span>
                  </td>
                  <td className="px-4 py-2">
                    <div className="w-40"><ProgressBar value={r.progress} /></div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
