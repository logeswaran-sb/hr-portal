import { useState } from "react";
export default function ApprovalChainEditor({chain, onChange}:{chain:string[]; onChange:(c:string[])=>void}){
  const [input, setInput] = useState("");
  function add(){
    if(!input.trim()) return;
    onChange([...chain, input.trim()]);
    setInput("");
  }
  function remove(i:number){
    const arr = [...chain]; arr.splice(i,1); onChange(arr);
  }
  function move(i:number, dir:-1|1){
    const j = i+dir; if(j<0||j>=chain.length) return;
    const arr=[...chain]; const [it]=arr.splice(i,1); arr.splice(j,0,it); onChange(arr);
  }
  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <input className="border rounded px-3 py-2" placeholder="Add approver (e.g., Finance)"
          value={input} onChange={(e)=>setInput(e.target.value)} />
        <button type="button" className="px-3 py-2 rounded bg-indigo-600 text-white" onClick={add}>Add</button>
      </div>
      <ol className="list-decimal pl-5 space-y-1">
        {chain.map((c,i)=>(
          <li key={i} className="flex items-center gap-2">
            <span className="flex-1">{c}</span>
            <div className="space-x-1">
              <button type="button" className="px-2 py-1 border rounded" onClick={()=>move(i,-1)}>↑</button>
              <button type="button" className="px-2 py-1 border rounded" onClick={()=>move(i, 1)}>↓</button>
              <button type="button" className="px-2 py-1 border rounded" onClick={()=>remove(i)}>Remove</button>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
