import { useState } from "react";
export default function ClientTaskMatrix({clients, tasks, onChange}:{clients:string[]; tasks:string[]; onChange:(v:{clients:string[]; tasks:string[]})=>void}){
  const [c, setC] = useState(clients.join(", "));
  const [t, setT] = useState(tasks.join(", "));
  function apply(){
    onChange({ clients: c.split(",").map(s=>s.trim()).filter(Boolean),
               tasks:   t.split(",").map(s=>s.trim()).filter(Boolean)});
  }
  return (
    <div className="space-y-2">
      <label className="text-sm block">
        <span className="text-gray-600">Clients (comma separated)</span>
        <input className="mt-1 w-full border rounded px-3 py-2" value={c} onChange={(e)=>setC(e.target.value)} />
      </label>
      <label className="text-sm block">
        <span className="text-gray-600">Tasks (comma separated)</span>
        <input className="mt-1 w-full border rounded px-3 py-2" value={t} onChange={(e)=>setT(e.target.value)} />
      </label>
      <button type="button" className="px-3 py-2 rounded bg-indigo-600 text-white" onClick={apply}>Apply</button>
    </div>
  );
}
