import { Mail, Phone, ChevronDown } from "lucide-react";

export type OrgPerson = {
  id: string;
  name: string;
  title: string;
  email?: string;
  phone?: string;
  avatarUrl?: string;
  children?: OrgPerson[];
};

type Props = {
  person: OrgPerson;
  collapsed: boolean;
  onToggle: () => void;
  onFocus: () => void;
  highlight?: boolean;
};

export default function OrgCard({ person, collapsed, onToggle, onFocus, highlight }: Props) {
  return (
    <div className={`relative rounded-xl bg-white dark:bg-slate-900 border dark:border-slate-800 shadow-sm hover:shadow-md transition group ${highlight ? "ring-2 ring-brand-500" : ""}`}>
      {/* Header */}
      <div className="p-4 flex items-center gap-3">
        <img
          src={person.avatarUrl || `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(person.name)}`}
          alt={person.name}
          className="h-10 w-10 rounded-full object-cover ring-2 ring-white dark:ring-slate-900"
        />
        <div className="min-w-0 flex-1">
          <div className="font-medium truncate">{person.name}</div>
          <div className="text-xs text-muted truncate">{person.title}</div>
        </div>
        <button className="icon-btn" title="Toggle children" onClick={onToggle}>
          <ChevronDown className={`h-4 w-4 transition ${collapsed ? "" : "rotate-180"}`} />
        </button>
      </div>

      {/* Footer quick actions */}
      <div className="px-4 pb-3 flex items-center gap-3">
        {person.email && (
          <a href={`mailto:${person.email}`} className="text-muted hover:text-foreground inline-flex items-center gap-1 text-xs">
            <Mail className="h-3.5 w-3.5" /> Email
          </a>
        )}
        {person.phone && (
          <a href={`tel:${person.phone}`} className="text-muted hover:text-foreground inline-flex items-center gap-1 text-xs">
            <Phone className="h-3.5 w-3.5" /> Call
          </a>
        )}
        <button onClick={onFocus} className="ml-auto text-[11px] px-2 py-1 rounded-md bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700">
          Focus
        </button>
      </div>
    </div>
  );
}
