export default function TimesheetReports(){
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Timesheet — Reports</h1>
      <p className="text-gray-600">UI placeholder. Download/export reports by date range, employee, project/client and status.</p>
      <div className="rounded-lg border p-4 grid gap-3 md:grid-cols-3">
        <input className="border rounded px-3 py-2" placeholder="Employee or email"/>
        <input className="border rounded px-3 py-2" placeholder="Client / Project"/>
        <input className="border rounded px-3 py-2" placeholder="mm/dd/yyyy — mm/dd/yyyy"/>
        <button className="col-span-full bg-primary text-white rounded px-4 py-2">Generate CSV</button>
      </div>
    </div>
  );
}
