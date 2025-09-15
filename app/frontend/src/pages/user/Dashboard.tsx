import { useEffect, useState } from "react";

type UserProfile = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  jobTitle: string;
  location: string;
  employeeId: string;
  manager: string;
};

const PROFILE_KEY = "userProfile";
const ASSETS_KEY = "userAssets";

function seedProfile(): UserProfile {
  const seeded: UserProfile = {
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@company.com",
    phone: "+1 555 0100",
    department: "IT Operations",
    jobTitle: "Systems Administrator",
    location: "Chennai",
    employeeId: "EMP-10234",
    manager: "Jane Smith"
  };
  localStorage.setItem(PROFILE_KEY, JSON.stringify(seeded));
  return seeded;
}

function seedAssets(ownerEmail: string) {
  const demo = [
    {
      id: crypto.randomUUID(),
      ownerEmail,
      resourceType: "Laptop",
      model: "Dell Inspiron 4500",
      cpu: "Intel Core i7-1165G7",
      ram: "16 GB",
      hdd: "512 GB SSD",
      type: "Company-owned",
      issuedOn: "2024-07-15"
    },
    {
      id: crypto.randomUUID(),
      ownerEmail,
      resourceType: "Mouse",
      model: "Dell MS116",
      type: "Wired",
      issuedOn: "2024-07-16"
    },
    {
      id: crypto.randomUUID(),
      ownerEmail,
      resourceType: "Keyboard",
      model: "TVS Gold",
      type: "Wired",
      issuedOn: "2024-07-16"
    }
  ];
  localStorage.setItem(ASSETS_KEY, JSON.stringify(demo));
  return demo;
}

export default function Dashboard(){
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [assets, setAssets] = useState<any[]>([]);

  useEffect(() => {
    let p: UserProfile | null = null;
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      p = raw ? (JSON.parse(raw) as UserProfile) : seedProfile();
    } catch {
      p = seedProfile();
    }
    setProfile(p);

    try {
      const rawA = localStorage.getItem(ASSETS_KEY);
      let arr = rawA ? (JSON.parse(rawA) as any[]) : [];
      if (!arr || arr.length === 0) {
        arr = seedAssets(p.email);
      }
      setAssets(arr);
    } catch {
      setAssets(seedAssets(p!.email));
    }
  }, []);

  const myAssets = (profile && assets.length)
    ? assets.filter(a => (a.ownerEmail || "").toLowerCase() === profile.email.toLowerCase())
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">My Dashboard</h1>
        <p className="text-sm text-muted">Your profile and assigned IT assets.</p>
      </div>
      <section className="rounded-xl border dark:border-slate-800 p-5">
        <h2 className="text-lg font-semibold mb-4">Profile</h2>
        {profile && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            <div><div className="text-muted">First Name</div><div className="font-medium">{profile.firstName}</div></div>
            <div><div className="text-muted">Last Name</div><div className="font-medium">{profile.lastName}</div></div>
            <div><div className="text-muted">Email</div><div className="font-medium">{profile.email}</div></div>
            <div><div className="text-muted">Phone</div><div className="font-medium">{profile.phone}</div></div>
            <div><div className="text-muted">Department</div><div className="font-medium">{profile.department}</div></div>
            <div><div className="text-muted">Job Title</div><div className="font-medium">{profile.jobTitle}</div></div>
            <div><div className="text-muted">Location</div><div className="font-medium">{profile.location}</div></div>
            <div><div className="text-muted">Employee ID</div><div className="font-medium">{profile.employeeId}</div></div>
            <div><div className="text-muted">Manager</div><div className="font-medium">{profile.manager}</div></div>
          </div>
        )}
      </section>
      <section className="rounded-xl border dark:border-slate-800 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">IT Assets</h2>
          <div className="text-sm text-muted">Managed by IT · Read-only</div>
        </div>
        {(!profile || myAssets.length === 0) && (
          <div className="text-sm text-muted py-8 text-center">
            No assets assigned to your profile.
          </div>
        )}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {myAssets.map(a => (
            <div key={a.id} className="rounded-xl border dark:border-slate-800 p-4">
              <div className="font-semibold">{a.resourceType}</div>
              <div className="mt-2 text-sm grid grid-cols-2 gap-2">
                {a.model && (<><div className="text-muted">Model</div><div className="font-medium">{a.model}</div></>)}
                {a.cpu && (<><div className="text-muted">CPU</div><div className="font-medium">{a.cpu}</div></>)}
                {a.ram && (<><div className="text-muted">RAM</div><div className="font-medium">{a.ram}</div></>)}
                {a.hdd && (<><div className="text-muted">HDD/SSD</div><div className="font-medium">{a.hdd}</div></>)}
                {a.type && (<><div className="text-muted">Type</div><div className="font-medium">{a.type}</div></>)}
                {a.issuedOn && (<><div className="text-muted">Issued on</div><div className="font-medium">{new Date(a.issuedOn+'T00:00:00').toLocaleDateString()}</div></>)}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
