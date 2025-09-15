
import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

const KEY = "clients";
const DEFAULTS = ["CSM Ticket","CB Ticket","Stackbill"];

export default function AdminClients(){
  const [items, setItems] = useState<string[]>([]);
  const [value, setValue] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) setItems(DEFAULTS);
      else {
        const arr = JSON.parse(raw);
        setItems(Array.isArray(arr) && arr.length ? arr : DEFAULTS);
      }
    } catch { setItems(DEFAULTS); }
  }, []);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const add = () => {
    const v = value.trim();
    if (!v) return toast.error("Client name is required");
    if (items.includes(v)) return toast.error("Client already exists");
    setItems(prev => [...prev, v]);
    setValue("");
    toast.success("Client added");
  };
  const remove = (name: string) => {
    setItems(prev => prev.filter(i => i !== name));
    toast.success("Client removed");
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Clients</h1>
        <div className="flex gap-2">
          <input value={value} onChange={e=>setValue(e.target.value)} className="border rounded p-2" placeholder="New client name"/>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded flex items-center gap-2" onClick={add}>
            <Plus size={16}/> Add
          </button>
        </div>
      </div>

      <table className="w-full border rounded-lg">
        <thead className="bg-gray-100">
          <tr><th className="p-2 border w-12">#</th><th className="p-2 border text-left">Client</th><th className="p-2 border">Actions</th></tr>
        </thead>
        <tbody>
          {items.map((c,idx)=> (
            <tr key={c}>
              <td className="border p-2 text-center">{idx+1}</td>
              <td className="border p-2">{c}</td>
              <td className="border p-2 text-center">
                <button onClick={()=>remove(c)} className="text-red-600 hover:underline inline-flex items-center gap-1">
                  <Trash2 size={14}/> Delete
                </button>
              </td>
            </tr>
          ))}
          {items.length===0 && <tr><td colSpan={3} className="p-6 text-center text-sm text-muted">No clients configured.</td></tr>}
        </tbody>
      </table>
      <p className="text-sm text-muted">These options appear in the <b>Client</b> dropdown on the Timesheet &mdash; Add Work Log modal.</p>
    </div>
  );
}
