import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

/**
 * AddWorkLog — simple form per your field list.
 * Later: wire to API. For now we only validate and toast, then go back.
 */
export default function AddWorkLog() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    date: "",
    shift: "",
    client: "",
    ticketId: "",
    communication: "",
    comments: "",
    timeMin: "",
    replies: ""
  });

  const onChange = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    // Basic required validation
    if (!form.date || !form.shift || !form.client || !form.communication || !form.timeMin) {
      toast.error("Please fill all required fields.");
      return;
    }
    toast.success("Work log saved (mock).");
    navigate("/timesheets/week");
  };

  return (
    <div className="p-6 max-w-3xl">
      <button onClick={() => navigate(-1)} className="text-sm text-indigo-600 hover:underline mb-4">← Back</button>
      <h2 className="text-xl font-semibold mb-4">Add Work Log</h2>
      <form onSubmit={save} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Date *</label>
            <input type="date" name="date" value={form.date} onChange={onChange} className="w-full border rounded px-2 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium">Shift *</label>
            <select name="shift" value={form.shift} onChange={onChange} className="w-full border rounded px-2 py-2">
              <option value="">Select shift</option>
              <option>Morning</option>
              <option>General</option>
              <option>Mid-Shift</option>
              <option>Night</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">Client *</label>
            <select name="client" value={form.client} onChange={onChange} className="w-full border rounded px-2 py-2">
              <option value="">Select client</option>
              <option>CSM Ticket</option>
              <option>CB Ticket</option>
              <option>Stackbill</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">Ticket ID</label>
            <input name="ticketId" value={form.ticketId} onChange={onChange} className="w-full border rounded px-2 py-2" placeholder="e.g., 34141" />
          </div>
          <div>
            <label className="block text-sm font-medium">Communication *</label>
            <select name="communication" value={form.communication} onChange={onChange} className="w-full border rounded px-2 py-2">
              <option value="">Select type</option>
              <option>Email</option>
              <option>Chat</option>
              <option>Phone</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">Time in minutes *</label>
            <input name="timeMin" value={form.timeMin} onChange={onChange} className="w-full border rounded px-2 py-2" placeholder="e.g., 45" />
          </div>
          <div>
            <label className="block text-sm font-medium">Number of replies</label>
            <input name="replies" value={form.replies} onChange={onChange} className="w-full border rounded px-2 py-2" placeholder="e.g., 2" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium">Comments</label>
          <textarea name="comments" value={form.comments} onChange={onChange} className="w-full border rounded px-2 py-2" rows={4} />
        </div>

        <div className="flex gap-2">
          <button type="submit" className="bg-indigo-600 text-white rounded px-4 py-2 hover:bg-indigo-700">Save Log</button>
          <button type="button" onClick={() => navigate("/timesheets/week")} className="border rounded px-4 py-2">Cancel</button>
        </div>
      </form>
    </div>
  );
}
