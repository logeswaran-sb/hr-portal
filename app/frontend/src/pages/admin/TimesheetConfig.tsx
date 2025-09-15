export default function TimesheetConfig(){
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Timesheet — Configuration</h1>
      <p className="text-gray-600">UI placeholder. Configure rules such as week start day, min/max daily hours, overtime approval, and allowed clients/tasks.</p>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border p-4">
          <h2 className="font-medium mb-2">Policies</h2>
          <ul className="list-disc pl-5 text-sm text-gray-700">
            <li>Week starts on: Monday</li>
            <li>Daily min/max: 0 / 12 hours</li>
            <li>Require comments over 8h per day</li>
          </ul>
        </div>
        <div className="rounded-lg border p-4">
          <h2 className="font-medium mb-2">Submission</h2>
          <ul className="list-disc pl-5 text-sm text-gray-700">
            <li>Cutoff: Sunday 23:59</li>
            <li>Auto-reminder: Friday 16:00</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
