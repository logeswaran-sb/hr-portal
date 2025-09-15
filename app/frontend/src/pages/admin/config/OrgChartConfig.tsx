import { useState } from "react";

type Dept = {
  id: string;
  name: string;
  manager: string;
  parent?: string;
};

const seed: Dept[] = [
  { id: "d-eng", name: "Engineering", manager: "Priya N", parent: undefined },
  { id: "d-fe", name: "Frontend", manager: "Arun K", parent: "Engineering" },
  { id: "d-be", name: "Backend", manager: "Meera R", parent: "Engineering" },
  { id: "d-hr", name: "Human Resources", manager: "Jasmine U" },
];

export default function OrgChartConfig(){
  const [items, setItems] = useState<Dept[]>(seed);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState<Dept | null>(null);

  const filtered = items.filter(x => {
    const s = q.toLowerCase();
    return !s || x.name.toLowerCase().includes(s) || x.manager.toLowerCase().includes(s) || (x.parent||"").toLowerCase().includes(s);
  });

  const commit = (draft: Dept) => {
    setItems(prev => {
      const i = prev.findIndex(p => p.id === draft.id);
      if (i >= 0) { const cp=[...prev]; cp[i] = draft; return cp; }
      return [...prev, draft];
    });
    setOpen(false); setEdit(null);
  };

  const del = (id: string) => setItems(prev => prev.filter(x => x.id !== id));

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Org Chart — Configuration</h1>
          <p className="text-sm text-gray-500">Manage departments, parents, and managers (UI only).</p>
        </div>
        <div className="flex gap-2">
          <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search department or manager..." className="border rounded-md px-3 py-2 text-sm w-72"/>
          <button onClick={()=>{ setEdit({ id: crypto.randomUUID(), name: "", manager: "", parent: "" }); setOpen(true); }} className="bg-indigo-600 text-white px-3 py-2 rounded-md text-sm">
            Add Department
          </button>
        </div>
      </div>

      <div className="rounded-xl border bg-white overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-2 text-left">Department</th>
              <th className="px-4 py-2 text-left">Parent</th>
              <th className="px-4 py-2 text-left">Manager</th>
              <th className="px-4 py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && <tr><td colSpan={4} className="px-4 py-8 text-center text-gray-500">No departments.</td></tr>}
            {filtered.map(d => (
              <tr key={d.id} className="border-t">
                <td className="px-4 py-2">{d.name}</td>
                <td className="px-4 py-2">{d.parent || "-"}</td>
                <td className="px-4 py-2">{d.manager || "-"}</td>
                <td className="px-4 py-2 text-right">
                  <button onClick={()=>{ setEdit({...d}); setOpen(true); }} className="px-2 py-1 text-sm rounded border mr-2 hover:bg-gray-50">Edit</button>
                  <button onClick={()=>del(d.id)} className="px-2 py-1 text-sm rounded border text-red-600 hover:bg-red-50">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && edit && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-lg p-5 space-y-4">
            <div className="text-lg font-semibold">Department</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <label className="space-y-1">
                <span className="text-xs text-gray-500">Name</span>
                <input value={edit.name} onChange={e=>setEdit({...edit, name: e.target.value})} className="w-full border rounded-md px-3 py-2"/>
              </label>
              <label className="space-y-1">
                <span className="text-xs text-gray-500">Manager</span>
                <input value={edit.manager} onChange={e=>setEdit({...edit, manager: e.target.value})} className="w-full border rounded-md px-3 py-2"/>
              </label>
              <label className="space-y-1 md:col-span-2">
                <span className="text-xs text-gray-500">Parent (optional)</span>
                <input value={edit.parent||""} onChange={e=>setEdit({...edit, parent: e.target.value})} className="w-full border rounded-md px-3 py-2"/>
              </label>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={()=>{ setOpen(false); setEdit(null); }} className="px-3 py-2 rounded border">Cancel</button>
              <button onClick={()=>commit(edit)} className="px-3 py-2 rounded bg-indigo-600 text-white">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
