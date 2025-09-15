import { useState } from "react";
type Rule = { when: string; ifHoursBelow?: number; subject: string; body: string };
export default function ReminderRuleEditor({rules, onChange}:{rules:Rule[]; onChange:(v:Rule[])=>void}){
  const [draft, setDraft] = useState<Rule>({when:"Fri 16:00", subject:"Reminder", body:"Please submit hours."});
  function add(){
    onChange([...(rules||[]), draft]); setDraft({when:"Fri 16:00", subject:"Reminder", body:""});
  }
  function remove(i:number){
    const arr=[...rules]; arr.splice(i,1); onChange(arr);
  }
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <input className="border rounded px-3 py-2" placeholder="When (e.g., Fri 16:00)" value={draft.when} onChange={(e)=>setDraft({...draft, when:e.target.value})} />
        <input className="border rounded px-3 py-2" type="number" placeholder="If hours below (optional)" value={draft.ifHoursBelow||''} onChange={(e)=>setDraft({...draft, ifHoursBelow: e.target.value?Number(e.target.value):undefined})} />
        <input className="border rounded px-3 py-2 col-span-2" placeholder="Subject" value={draft.subject} onChange={(e)=>setDraft({...draft, subject:e.target.value})} />
        <textarea className="border rounded px-3 py-2 col-span-2" placeholder="Body" rows={3} value={draft.body} onChange={(e)=>setDraft({...draft, body:e.target.value})} />
      </div>
      <button type="button" className="px-3 py-2 rounded bg-indigo-600 text-white" onClick={add}>Add rule</button>
      <ul className="list-disc pl-5 space-y-1">
        {rules.map((r,i)=>(
          <li key={i} className="flex items-center gap-2">
            <span className="flex-1 text-sm">{r.when} — subj: {r.subject}{r.ifHoursBelow?` (if < ${r.ifHoursBelow}h)`:''}</span>
            <button type="button" className="px-2 py-1 border rounded" onClick={()=>remove(i)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
