export default function OrgChartConfig(){
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Org Chart — Configuration</h1>
      <p className="text-gray-600">UI placeholder. Manage roots, hidden roles, and display preferences.</p>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded border p-4">
          <h2 className="font-medium mb-2">Display</h2>
          <label className="flex gap-2 items-center text-sm"><input type="checkbox" /> Show photos</label>
          <label className="flex gap-2 items-center text-sm"><input type="checkbox" /> Show dotted-line managers</label>
        </div>
        <div className="rounded border p-4">
          <h2 className="font-medium mb-2">Roots</h2>
          <input className="border rounded px-3 py-2 w-full" placeholder="Root email(s), comma separated"/>
        </div>
      </div>
    </div>
  );
}
