import { useState } from "react";

type Topic = { id: string; title: string; active: boolean };
type Template = { id: string; name: string; topics: string[] };
type Cycle = { frequency: "Quarterly" | "Biannual" | "Annual"; dueDay: number };

const seedTopics: Topic[] = [
  { id:"t1", title: "Complete tasks ahead of schedule", active: true },
  { id:"t2", title: "Increase output", active: true },
  { id:"t3", title: "Reduce errors", active: true },
  { id:"t4", title: "Enhance written communication", active: true },
  { id:"t5", title: "Practice active listening", active: true },
  { id:"t6", title: "Provide proactive updates", active: true },
  { id:"t7", title: "Lead a cross-functional project", active: true },
  { id:"t8", title: "Increase team engagement", active: true },
];

const seedTemplate: Template = { id:"std", name:"Standard Review", topics: seedTopics.map(t=>t.id) };
const seedCycle: Cycle = { frequency: "Quarterly", dueDay: 10 };

export default function PerformanceConfig(){
  const [topics, setTopics] = useState<Topic[]>(seedTopics);
  const [template, setTemplate] = useState<Template>(seedTemplate);
  const [cycle, setCycle] = useState<Cycle>(seedCycle);

  const toggleTopic = (id: string) => {
    setTopics(prev => prev.map(t => t.id===id ? { ...t, active: !t.active } : t));
  };

  const addTopic = () => {
    const title = window.prompt("Enter new topic title");
    if (!title || !title.trim()) return;
    const t: Topic = { id: crypto.randomUUID(), title: title.trim(), active: true };
    setTopics(prev => [...prev, t]);
  };

  const removeTopic = (id: string) => {
    setTopics(prev => prev.filter(t => t.id !== id));
    setTemplate(prev => ({ ...prev, topics: prev.topics.filter(tid => tid !== id) }));
  };

  const save = () => {
    const data = { topics, template, cycle };
    alert("Saved (UI only)\n\n" + JSON.stringify(data, null, 2));
  };

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-1">
        <h1 className="text-xl font-semibold">Performance — Configuration</h1>
        <p className="text-sm text-gray-500">Define topics, templates and review cycles.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Topics Library */}
        <div className="rounded-xl border bg-white p-5 space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div className="font-semibold">Topics Library</div>
            <button onClick={addTopic} className="px-3 py-1.5 rounded border text-sm hover:bg-gray-50">Add</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {topics.map(t => (
              <div key={t.id} className="flex items-center gap-2 rounded-lg border px-3 py-2">
                <input type="checkbox" checked={t.active} onChange={()=>toggleTopic(t.id)} />
                <input
                  className="flex-1 border-none outline-none text-sm"
                  value={t.title}
                  onChange={e=>setTopics(prev => prev.map(x => x.id===t.id ? { ...x, title: e.target.value } : x))}
                />
                <button
                  onClick={()=>removeTopic(t.id)}
                  className="text-xs text-red-600 border px-2 py-1 rounded hover:bg-red-50"
                  title="Remove topic"
                >
                  Remove
                </button>
              </div>
            ))}
            {topics.length===0 && <div className="text-sm text-gray-500">No topics configured.</div>}
          </div>
        </div>

        {/* Template & Cycle */}
        <div className="rounded-xl border bg-white p-5 space-y-4">
          <div className="font-semibold">Template</div>
          <label className="space-y-1 block">
            <span className="text-xs text-gray-500">Name</span>
            <input value={template.name} onChange={e=>setTemplate({...template, name:e.target.value})} className="w-full border rounded-md px-3 py-2"/>
          </label>
          <div className="text-xs text-gray-500">Included topics: {template.topics.length}</div>
          <button
            onClick={()=>setTemplate({...template, topics: topics.filter(t=>t.active).map(t=>t.id) })}
            className="px-3 py-2 rounded border text-sm"
          >
            Sync with active topics
          </button>

          <div className="pt-4 space-y-2">
            <div className="font-semibold">Cycle</div>
            <label className="space-y-1 block">
              <span className="text-xs text-gray-500">Frequency</span>
              <select
                value={cycle.frequency}
                onChange={e=>setCycle({...cycle, frequency: e.target.value as Cycle["frequency"]})}
                className="w-full border rounded-md px-3 py-2"
              >
                <option>Quarterly</option>
                <option>Biannual</option>
                <option>Annual</option>
              </select>
            </label>
            <label className="space-y-1 block">
              <span className="text-xs text-gray-500">Default due day</span>
              <input
                type="number" min={1} max={28}
                value={cycle.dueDay}
                onChange={e=>setCycle({...cycle, dueDay: Number(e.target.value||1)})}
                className="w-full border rounded-md px-3 py-2"
              />
            </label>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <button onClick={save} className="px-4 py-2 rounded bg-indigo-600 text-white">Save</button>
        <button onClick={()=>{ window.location.reload(); }} className="px-4 py-2 rounded border">Reset</button>
      </div>
    </div>
  );
}
