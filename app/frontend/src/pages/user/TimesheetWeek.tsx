import { useState } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

/**
 * TimesheetWeek — Work Logs screen
 * - Restores "Add Work Log" button to /timesheets/add-log
 * - Suppresses toast on initial load; only shows after Apply
 * - Removes unused state that broke the build
 */
export default function TimesheetWeek() {
  const navigate = useNavigate();
  const [logs] = useState<any[]>([]); // empty by default

  const applyFilter = () => {
    if (logs.length === 0) {
      toast.info("No records for the selected date(s)");
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Work Logs</h2>
        <button
          onClick={() => navigate("/timesheets/add-log")}
          className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-white hover:bg-indigo-700 transition"
          aria-label="Add Work Log"
        >
          <span>＋</span>
          <span>Add Work Log</span>
        </button>
      </div>

      {/* Filters */}
      <div className="mb-6 space-y-4">
        <div>
          <label className="block text-sm font-medium">Filter by single date:</label>
          <div className="flex gap-2 mt-1">
            <input type="date" className="border px-2 py-1 rounded" />
            <button onClick={applyFilter} className="px-4 py-1 bg-indigo-600 text-white rounded">
              Apply
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium">Filter by date range:</label>
          <div className="flex gap-2 mt-1">
            <input type="date" className="border px-2 py-1 rounded" />
            <input type="date" className="border px-2 py-1 rounded" />
            <button onClick={applyFilter} className="px-4 py-1 bg-indigo-600 text-white rounded">
              Apply
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-3 py-2">Date</th>
            <th className="border px-3 py-2">Shift</th>
            <th className="border px-3 py-2">Client</th>
            <th className="border px-3 py-2">Ticket ID</th>
            <th className="border px-3 py-2">Communication</th>
            <th className="border px-3 py-2">Comments</th>
            <th className="border px-3 py-2">Time (min)</th>
            <th className="border px-3 py-2">Replies</th>
            <th className="border px-3 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {logs.length > 0 ? (
            logs.map((log, idx) => (
              <tr key={idx}>
                <td className="border px-3 py-2">{log.date}</td>
                <td className="border px-3 py-2">{log.shift}</td>
                <td className="border px-3 py-2">{log.client}</td>
                <td className="border px-3 py-2">{log.ticketId}</td>
                <td className="border px-3 py-2">{log.communication}</td>
                <td className="border px-3 py-2">{log.comments}</td>
                <td className="border px-3 py-2">{log.time}</td>
                <td className="border px-3 py-2">{log.replies}</td>
                <td className="border px-3 py-2">Edit | Delete</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={9} className="text-center py-6 text-gray-500">
                No records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
