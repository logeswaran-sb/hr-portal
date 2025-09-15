export default function ApprovalChain({ items }:{ items: { role: string; etaDays?: number }[] }) {
  return (
    <div className="rounded-xl border dark:border-slate-800 p-4 bg-white dark:bg-slate-900">
      <div className="text-sm font-medium mb-2">Approval Chain</div>
      <div className="flex items-center gap-3 flex-wrap">
        {items.map((it, idx) => (
          <div key={it.role} className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gray-100 dark:bg-slate-800 grid place-items-center text-xs">{idx+1}</div>
            <div className="text-sm">
              <div className="font-medium">{it.role}</div>
              {it.etaDays ? <div className="text-xs text-muted">~{it.etaDays} business days</div> : null}
            </div>
            {idx < items.length-1 && <div className="w-8 h-px bg-gray-300 dark:bg-slate-700 mx-1" />}
          </div>
        ))}
      </div>
    </div>
  );
}
