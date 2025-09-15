import { useEffect, useMemo, useState } from "react";

type Employee = {
  id: string;
  fullName: string;
  email: string;
  employeeId: string;
  phone: string;
  gender: string;
  dateOfBirth: string;
  designation: string;
  department: string;
  createdOn: string;
};

type Option = { title: string; active: boolean };

const SEED_DESIGNATIONS: Option[] = [
  { title: "Senior Engineer", active: true },
  { title: "Engineer", active: true },
  { title: "QA Analyst", active: true },
  { title: "HR Partner", active: true },
  { title: "Manager", active: true },
  { title: "Director", active: true },
];

const SEED_DEPARTMENTS: Option[] = [
  { title: "Engineering", active: true },
  { title: "Human Resources", active: true },
  { title: "Finance", active: true },
  { title: "Operations", active: true },
  { title: "Sales", active: true },
  { title: "Support", active: true },
];

function loadOptions(key: string, seed: Option[]): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(seed));
      return seed.filter(o=>o.active).map(o=>o.title);
    }
    const list: Option[] = JSON.parse(raw);
    return (Array.isArray(list) ? list : seed).filter(o=>o.active).map(o=>o.title);
  } catch {
    return seed.filter(o=>o.active).map(o=>o.title);
  }
}

export default function Employees(){
  // source options from localStorage written by PeopleConfig
  const [designations, setDesignations] = useState<string[]>([]);
  const [departments, setDepartments] = useState<string[]>([]);

  useEffect(()=>{
    setDesignations(loadOptions("hr_designations", SEED_DESIGNATIONS));
    setDepartments(loadOptions("hr_departments", SEED_DEPARTMENTS));
  },[]);

  const [rows, setRows] = useState<Employee[]>([
    { id: "e1", fullName: "Arun Kumar", email: "arun@company.com", employeeId: "EMP001", phone: "+91-9000000001", gender: "Male", dateOfBirth: "1992-05-11", designation: "Senior Engineer", department: "Engineering", createdOn: "2025-09-01" },
    { id: "e2", fullName: "Meera Rao", email: "meera@company.com", employeeId: "EMP002", phone: "+91-9000000002", gender: "Female", dateOfBirth: "1990-11-03", designation: "HR Partner", department: "Human Resources", createdOn: "2025-08-21" },
  ]);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(true);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("Male");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [designation, setDesignation] = useState<string>("");
  const [department, setDepartment] = useState<string>("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  useEffect(()=>{
    // set default dropdown selections when options loaded
    if (!designation && designations.length) setDesignation(designations[0]);
    if (!department && departments.length) setDepartment(departments[0]);
  }, [designations, departments]);

  const filtered = useMemo(()=>{
    const s = q.trim().toLowerCase();
    if(!s) return rows;
    return rows.filter(r =>
      [r.fullName, r.email, r.employeeId, r.phone, r.gender, r.designation, r.department].some(v => v.toLowerCase().includes(s))
    );
  },[q, rows]);

  const resetForm = () => {
    setFullName(""); setEmail(""); setEmployeeId(""); setPhone("");
    setGender("Male"); setDateOfBirth("");
    setDesignation(designations[0] || ""); setDepartment(departments[0] || "");
    setPassword(""); setConfirm(""); setSendingEmail(true);
  };

  const onAdd = () => {
    if(!fullName.trim() || !email.trim() || !employeeId.trim()){
      alert("Please fill Full Name, Email, and Employee ID");
      return;
    }
    if(password !== confirm){
      alert("Passwords do not match");
      return;
    }
    const rec: Employee = {
      id: crypto.randomUUID(),
      fullName: fullName.trim(),
      email: email.trim(),
      employeeId: employeeId.trim(),
      phone: phone.trim(),
      gender, dateOfBirth,
      designation: designation || (designations[0] || ""),
      department: department || (departments[0] || ""),
      createdOn: new Date().toISOString().slice(0,10),
    };
    setRows(prev => [rec, ...prev]);
    setOpen(false);
    resetForm();
    if(sendingEmail){
      console.log("Would send email to", rec.email);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Employees</h1>
          <p className="text-sm text-gray-500">Directory of employees (UI only). Use Add Employee to create new entries.</p>
        </div>
        <div className="flex items-center gap-2">
          <input className="border rounded-md px-3 py-2 text-sm w-72" placeholder="Search name, email, ID, dept..."
                 value={q} onChange={e=>setQ(e.target.value)} />
          <button onClick={()=>{ resetForm(); setOpen(true); }} className="px-3 py-2 rounded bg-indigo-600 text-white text-sm">Add Employee</button>
        </div>
      </div>

      <div className="rounded-xl border bg-white overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Employee ID</th>
              <th className="px-4 py-2 text-left">Phone</th>
              <th className="px-4 py-2 text-left">Gender</th>
              <th className="px-4 py-2 text-left">Date of Birth</th>
              <th className="px-4 py-2 text-left">Designation</th>
              <th className="px-4 py-2 text-left">Department</th>
              <th className="px-4 py-2 text-left">Created</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length===0 && <tr><td colSpan={9} className="px-4 py-10 text-center text-gray-500">No employees found.</td></tr>}
            {filtered.map(r => (
              <tr key={r.id} className="border-t">
                <td className="px-4 py-2">{r.fullName}</td>
                <td className="px-4 py-2">{r.email}</td>
                <td className="px-4 py-2">{r.employeeId}</td>
                <td className="px-4 py-2">{r.phone}</td>
                <td className="px-4 py-2">{r.gender}</td>
                <td className="px-4 py-2">{r.dateOfBirth || "-"}</td>
                <td className="px-4 py-2">{r.designation}</td>
                <td className="px-4 py-2">{r.department}</td>
                <td className="px-4 py-2">{r.createdOn}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4">
          <div className="w-full max-w-3xl rounded-2xl bg-white shadow-lg p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="text-lg font-semibold">Add Employee</div>
              <button onClick={()=>setOpen(false)} className="text-sm rounded border px-2 py-1">Close</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="space-y-1">
                <span className="text-xs text-gray-500">Employee Full Name</span>
                <input className="w-full border rounded-md px-3 py-2" value={fullName} onChange={e=>setFullName(e.target.value)} />
              </label>
              <label className="space-y-1">
                <span className="text-xs text-gray-500">Email</span>
                <input type="email" className="w-full border rounded-md px-3 py-2" value={email} onChange={e=>setEmail(e.target.value)} />
              </label>
              <label className="space-y-1">
                <span className="text-xs text-gray-500">Employee ID</span>
                <input className="w-full border rounded-md px-3 py-2" value={employeeId} onChange={e=>setEmployeeId(e.target.value)} />
              </label>
              <label className="space-y-1">
                <span className="text-xs text-gray-500">Phone Number</span>
                <input className="w-full border rounded-md px-3 py-2" value={phone} onChange={e=>setPhone(e.target.value)} />
              </label>

              <label className="space-y-1">
                <span className="text-xs text-gray-500">Gender</span>
                <select className="w-full border rounded-md px-3 py-2" value={gender} onChange={e=>setGender(e.target.value)}>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="space-y-1">
                <span className="text-xs text-gray-500">Date of Birth</span>
                <input type="date" className="w-full border rounded-md px-3 py-2" value={dateOfBirth} onChange={e=>setDateOfBirth(e.target.value)} />
              </label>

              <label className="space-y-1">
                <span className="text-xs text-gray-500">Department</span>
                <select className="w-full border rounded-md px-3 py-2" value={department} onChange={e=>setDepartment(e.target.value)}>
                  {departments.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </label>
              <label className="space-y-1">
                <span className="text-xs text-gray-500">Designation</span>
                <select className="w-full border rounded-md px-3 py-2" value={designation} onChange={e=>setDesignation(e.target.value)}>
                  {designations.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </label>

              <label className="space-y-1">
                <span className="text-xs text-gray-500">Password</span>
                <input type="password" className="w-full border rounded-md px-3 py-2" value={password} onChange={e=>setPassword(e.target.value)} />
              </label>
              <label className="space-y-1">
                <span className="text-xs text-gray-500">Confirm Password</span>
                <input type="password" className="w-full border rounded-md px-3 py-2" value={confirm} onChange={e=>setConfirm(e.target.value)} />
              </label>

              <label className="flex items-center gap-2 md:col-span-2">
                <input type="checkbox" checked={sendingEmail} onChange={e=>setSendingEmail(e.target.checked)} />
                <span className="text-sm">Send email notification about account creation.</span>
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button onClick={()=>setOpen(false)} className="px-3 py-2 rounded border">Cancel</button>
              <button onClick={onAdd} className="px-3 py-2 rounded bg-indigo-600 text-white">Add Employee</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
