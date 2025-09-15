import { useState } from "react";

type Approver = { id: string; name: string; role: string };
type Checklist = { id: string; text: string; required: boolean };
type FormField = { id: string; label: string; required: boolean };

const seedApprovers: Approver[] = [
  { id:"a1", name:"Line Manager", role:"Manager" },
  { id:"a2", name:"HR Partner", role:"HR" },
  { id:"a3", name:"IT Admin", role:"IT" },
];

const seedChecklist: Checklist[] = [
  { id:"c1", text:"Return laptop & accessories", required:true },
  { id:"c2", text:"Revoke system access", required:true },
  { id:"c3", text:"Knowledge handover document", required:false },
];

const seedFields: FormField[] = [
  { id:"f1", label:"Reason for resignation", required:true },
  { id:"f2", label:"Proposed last working day", required:true },
  { id:"f3", label:"Forwarding email", required:false },
];

export default function ExitWorkflowConfig(){
  const [approvers, setApprovers] = useState<Approver[]>(seedApprovers);
  const [checklist, setChecklist] = useState<Checklist[]>(seedChecklist);
  const [fields, setFields] = useState<FormField[]>(seedFields);

  const addApprover = () => setApprovers(prev => [...prev, { id: crypto.randomUUID(), name:"New Approver", role:"" }]);
  const addChecklist = () => setChecklist(prev => [...prev, { id: crypto.randomUUID(), text:"New item", required:false }]);
  const addField = () => setFields(prev => [...prev, { id: crypto.randomUUID(), label:"New field", required:false }]);

  const save = () => {
    const data = { approvers, checklist, fields };
    alert("Saved (UI only)\n\n" + JSON.stringify(data, null, 2));
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-xl font-semibold">Exit Workflow — Configuration</h1>
        <p className="text-sm text-gray-500">Define form fields, approval chain && offboarding checklist.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Fields */}
        <div className="rounded-xl border bg-white p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="font-semibold">Form Fields</div>
            <button onClick={addField} className="px-2 py-1 rounded border text-sm">Add</button>
          </div>
          <div className="space-y-2">
            {fields.map(f => (
              <label key={f.id} className="flex items-center gap-2 border rounded-lg px-3 py-2">
                <input className="flex-1 border-none outline-none" value={f.label} onChange={e=>setFields(prev => prev.map(x => x.id===f.id ? { ...x, label:e.target.value } : x))} />
                <label className="flex items-center gap-1 text-xs text-gray-600">
                  <input type="checkbox" checked={f.required} onChange={e=>setFields(prev => prev.map(x => x.id===f.id ? { ...x, required:e.target.checked } : x))}/>
                  Required
                </label>
              </label>
            ))}
            {fields.length===0 && <div className="text-sm text-gray-500">No fields.</div>}
          </div>
        </div>

        {/* Approval Chain */}
        <div className="rounded-xl border bg-white p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="font-semibold">Approval Chain</div>
            <button onClick={addApprover} className="px-2 py-1 rounded border text-sm">Add</button>
          </div>
          <ol className="space-y-2 list-decimal list-inside">
            {approvers.map((a, idx) => (
              <li key={a.id} className="border rounded-lg px-3 py-2">
                <div className="flex items-center gap-2">
                  <input className="flex-1 border rounded px-2 py-1" value={a.name} onChange={e=>setApprovers(prev => prev.map(x => x.id===a.id? { ...x, name:e.target.value } : x))}/>
                  <input className="w-40 border rounded px-2 py-1" placeholder="Role" value={a.role} onChange={e=>setApprovers(prev => prev.map(x => x.id===a.id? { ...x, role:e.target.value } : x))} />
                </div>
                <div className="text-xs text-gray-500 mt-1">Step {idx+1}</div>
              </li>
            ))}
          </ol>
          {approvers.length===0 && <div className="text-sm text-gray-500">No approvers.</div>}
        </div>

        {/* Offboarding Checklist */}
        <div className="rounded-xl border bg-white p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="font-semibold">Offboarding Checklist</div>
            <button onClick={addChecklist} className="px-2 py-1 rounded border text-sm">Add</button>
          </div>
          <div className="space-y-2">
            {checklist.map(c => (
              <label key={c.id} className="flex items-center gap-2 border rounded-lg px-3 py-2">
                <input className="flex-1 border-none outline-none" value={c.text} onChange={e=>setChecklist(prev => prev.map(x => x.id===c.id ? { ...x, text:e.target.value } : x))} />
                <label className="flex items-center gap-1 text-xs text-gray-600">
                  <input type="checkbox" checked={c.required} onChange={e=>setChecklist(prev => prev.map(x => x.id===c.id ? { ...x, required:e.target.checked } : x))} />
                  Required
                </label>
              </label>
            ))}
            {checklist.length===0 && <div className="text-sm text-gray-500">No items.</div>}
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <button onClick={save} className="px-4 py-2 rounded bg-indigo-600 text-white">Save</button>
        <button onClick={()=>{ location.reload(); }} className="px-4 py-2 rounded border">Reset</button>
      </div>
    </div>
  );
}
