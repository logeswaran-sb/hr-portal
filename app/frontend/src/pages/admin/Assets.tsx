import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

type Asset = {
  id: string;
  ownerEmail: string;
  resourceType: string;
  model?: string;
  cpu?: string;
  ram?: string;
  hdd?: string;
  type?: string;
  issuedOn?: string;
};

const ASSETS_KEY = "userAssets";

export default function AdminAssets(){
  const [items, setItems] = useState<Asset[]>([]);
  const [form, setForm] = useState<Partial<Asset>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(ASSETS_KEY);
      setItems(raw ? JSON.parse(raw) as Asset[] : []);
    } catch { setItems([]); }
  }, []);

  useEffect(() => {
    localStorage.setItem(ASSETS_KEY, JSON.stringify(items));
  }, [items]);

  const add = () => {
    if (!form.ownerEmail) return toast.error("Owner email is required");
    if (!form.resourceType) return toast.error("Resource type is required");
    const entry: Asset = {
      id: crypto.randomUUID(),
      ownerEmail: (form.ownerEmail || "").trim(),
      resourceType: (form.resourceType || "").trim(),
      model: form.model?.trim(),
      cpu: form.cpu?.trim(),
      ram: form.ram?.trim(),
      hdd: form.hdd?.trim(),
      type: form.type?.trim(),
      issuedOn: form.issuedOn || undefined
    };
    setItems(prev => [entry, ...prev]);
    setForm({});
    toast.success("Asset added");
  };

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
    toast.success("Asset removed");
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Assets</h1>
        <div className="flex gap-2">
          <input className="input" placeholder="Owner email" value={form.ownerEmail || ""} onChange={e=>setForm({...form, ownerEmail: e.target.value})} />
          <input className="input" placeholder="Resource Type (Laptop/Mouse/Keyboard)" value={form.resourceType || ""} onChange={e=>setForm({...form, resourceType: e.target.value})} />
          <input className="input" placeholder="Model" value={form.model || ""} onChange={e=>setForm({...form, model: e.target.value})} />
          <input className="input" placeholder="CPU" value={form.cpu || ""} onChange={e=>setForm({...form, cpu: e.target.value})} />
          <input className="input" placeholder="RAM" value={form.ram || ""} onChange={e=>setForm({...form, ram: e.target.value})} />
          <input className="input" placeholder="HDD/SSD" value={form.hdd || ""} onChange={e=>setForm({...form, hdd: e.target.value})} />
          <input className="input" placeholder="Type (Wired/Wireless)" value={form.type || ""} onChange={e=>setForm({...form, type: e.target.value})} />
          <input className="input" type="date" placeholder="Issued On" value={form.issuedOn || ""} onChange={e=>setForm({...form, issuedOn: e.target.value})} />
          <button className="btn-primary flex items-center gap-2" onClick={add}><Plus className="h-4 w-4"/> Add</button>
        </div>
      </div>

      <div className="rounded-xl border dark:border-slate-800 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-slate-900/60">
            <tr className="[&_th]:text-left [&_th]:px-3 [&_th]:py-2">
              <th>Owner</th><th>Type</th><th>Model</th><th>CPU</th><th>RAM</th><th>HDD/SSD</th><th>Subtype</th><th>Issued On</th><th className="text-right pr-3">Actions</th>
            </tr>
          </thead>
          <tbody className="[&_td]:px-3 [&_td]:py-2 divide-y dark:divide-slate-800">
            {items.length === 0 && (
              <tr>
                <td colSpan={9} className="text-center py-10 text-muted">No assets configured.</td>
              </tr>
            )}
            {items.map(a => (
              <tr key={a.id}>
                <td>{a.ownerEmail}</td>
                <td>{a.resourceType}</td>
                <td>{a.model || "-"}</td>
                <td>{a.cpu || "-"}</td>
                <td>{a.ram || "-"}</td>
                <td>{a.hdd || "-"}</td>
                <td>{a.type || "-"}</td>
                <td>{a.issuedOn ? new Date(a.issuedOn+'T00:00:00').toLocaleDateString() : "-"}</td>
                <td className="text-right pr-3">
                  <button className="btn-xs danger" onClick={()=>removeItem(a.id)}><Trash2 className="h-3.5 w-3.5"/> Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
