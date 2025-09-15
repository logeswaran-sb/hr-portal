export default function ExitWorkflowConfig(){
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Exit Workflow — Configuration</h1>
      <p className="text-gray-600">UI placeholder. Configure approval chain, notice periods, and checklist templates.</p>
      <div className="rounded border p-4 grid gap-3 md:grid-cols-2">
        <input className="border rounded px-3 py-2" placeholder="Default notice period (days)"/>
        <input className="border rounded px-3 py-2" placeholder="Approval chain (e.g., Manager → HR)"/>
        <button className="col-span-full bg-primary text-white rounded px-4 py-2">Save</button>
      </div>
    </div>
  );
}
