import { useEffect, useState } from "react";

type Row = { id: string; title: string; active: boolean };

const SEED_DESIGNATIONS: Row[] = [
  { id:"d1", title:"Engineer", active:true },
  { id:"d2", title:"Senior Engineer", active:true },
  { id:"d3", title:"QA Analyst", active:true },
  { id:"d4", title:"Manager", active:true },
  { id:"d5", title:"HR Partner", active:true },
  { id:"d6", title:"Director", active:true },
];

const SEED_DEPARTMENTS: Row[] = [
  { id:"p1", title:"Engineering", active:true },
  { id:"p2", title:"Human Resources", active:true },
  { id:"p3", title:"Finance", active:true },
  { id:"p4", title:"Operations", active:true },
  { id:"p5", title:"Sales", active:true },
  { id:"p6", title:"Support", active:true },
];

function save(key: string, list: Row[]){
  localStorage.setItem(key, JSON.stringify(list));
}
function load(key: string, seed: Row[]): Row[] {
  try {
    const raw = localStorage.getItem(key);
    if(!raw){ save(key, seed); return seed; }
    const list = JSON.parse(raw);
    if(Array.isArray(list)) return list;
    save(key, seed); return seed;
  } catch {
    save(key, seed); return seed;
  }
}

export default function PeopleConfig(){
  const [designations, setDesignations] = useState<Row[]>([]);
  const [departments, setDepartments] = useState<Row[]>([]);

  useEffect(()=>{
    setDesignations(load("hr_designations", SEED_DESIGNATIONS));
    setDepartments(load("hr_departments", SEED_DEPARTMENTS));
  },[]);

  useEffect(()=>{ save("hr_designations", designations); },[designations]);
  useEffect(()=>{ save("hr_departments", departments); },[departments]);

  const addRow = (kind: "des"|"dep") => {
    const title = window.prompt(kind==="des" ? "New designation" : "New department");
    if(!title || !title.trim()) return;
    const setter = kind==="des" ? setDesignations : setDepartments;
    setter(prev => [...prev, { id: crypto.randomUUID(), title: title.trim(), active: true }]);
  };

  const Section = ({title, rows, setRows}:{title:string; rows:Row[]; setRows:React.Dispatch<React.SetStateAction<Row[]>>}) => (
    <div className="rounded-xl border bg-white p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="font-semibold">{title}</div>
        <button onClick={()=>addRow(title.includes("Designation")?"des":"dep")} className="px-3 py-1.5 rounded border text-sm hover:bg-gray-50">Add</button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-2 text-left">Title</th>
              <th className="px-4 py-2 text-left">Active</th>
              <th className="px-4 py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.length===0 && <tr><td colSpan={3} className="px-4 py-8 text-center text-gray-500">No items.</td></tr>}
            {rows.map(r => (
              <tr key={r.id} className="border-t">
                <td className="px-4 py-2">
                  <input className="border rounded px-2 py-1 w-full" value={r.title}
                         onChange={e=>setRows(prev=>prev.map(x=>x.id===r.id?{...x, title:e.target.value}:x))}/>
                </td>
                <td className="px-4 py-2">
                  <input type="checkbox" checked={r.active}
                         onChange={e=>setRows(prev=>prev.map(x=>x.id===r.id?{...x, active:e.target.checked}:x))}/>
                </td>
                <td className="px-4 py-2 text-right">
                  <button onClick={()=>setRows(prev=>prev.filter(x=>x.id!==r.id))}
                          className="px-2 py-1 text-sm rounded border text-red-600 hover:bg-red-50">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="text-xs text-gray-500">Saved locally. Employees page reads from this list for dropdowns.</div>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-xl font-semibold">People — Configuration</h1>
        <p className="text-sm text-gray-500">Manage options for employee-related dropdowns.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Section title="Designations" rows={designations} setRows={setDesignations} />
        <Section title="Departments" rows={departments} setRows={setDepartments} />
      </div>
    </div>
  );
}
