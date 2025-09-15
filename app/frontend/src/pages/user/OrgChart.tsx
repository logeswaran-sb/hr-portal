import { useMemo, useState } from "react";
import OrgCard, { type OrgPerson } from "../../components/org/OrgCard";
import { ORG_ROOT, flatten, findPath } from "../../api/org.mock";
import { Search, ZoomIn, ZoomOut, Download } from "lucide-react";

type CollapsedMap = Record<string, boolean>;

function TreeLayer({ nodes, collapsed, setCollapsed, focusId, setFocusId }:{ 
  nodes: OrgPerson[]; 
  collapsed: CollapsedMap;
  setCollapsed: (id: string, v: boolean)=>void;
  focusId?: string;
  setFocusId: (id: string)=>void;
}) {
  return (
    <div className="flex flex-col items-center w-full">
      {nodes.map(node => (
        <div key={node.id} className="w-full">
          <div className="flex justify-center">
            <OrgCard
              person={node}
              collapsed={!!collapsed[node.id]}
              onToggle={() => setCollapsed(node.id, !collapsed[node.id])}
              onFocus={() => setFocusId(node.id)}
              highlight={focusId === node.id}
            />
          </div>
          {/* Children */}
          {!collapsed[node.id] && node.children && node.children.length > 0 && (
            <div className="relative mt-4 mb-6">
              {/* connectors */}
              <div className="absolute left-1/2 -translate-x-1/2 top-0 h-4 w-px bg-gray-300 dark:bg-slate-700" />
              <div className="pt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {node.children.map(child => (
                  <div key={child.id} className="relative">
                    <div className="absolute left-1/2 -translate-x-1/2 -top-4 h-4 w-px bg-gray-300 dark:bg-slate-700" />
                    <TreeLayer 
                      nodes={[child]} 
                      collapsed={collapsed} 
                      setCollapsed={setCollapsed} 
                      focusId={focusId}
                      setFocusId={setFocusId}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function OrgChart() {
  const [collapse, setCollapse] = useState<CollapsedMap>({});
  const [query, setQuery] = useState("");
  const all = useMemo(() => flatten(ORG_ROOT), []);

  const [focusId, setFocusId] = useState<string | undefined>(ORG_ROOT.id);
  const focusPath = useMemo(() => focusId ? findPath(ORG_ROOT, focusId) ?? [ORG_ROOT] : [ORG_ROOT], [focusId]);

  function setCollapsed(id: string, v: boolean) {
    setCollapse(prev => ({ ...prev, [id]: v }));
  }
  function expandAll() { setCollapse({}); }
  function collapseAll() {
    const m: CollapsedMap = {};
    all.forEach(p => { if (p.children && p.children.length) m[p.id] = true; });
    setCollapse(m);
  }

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return all.filter(p => p.name.toLowerCase().includes(q) || (p.title||"").toLowerCase().includes(q)).slice(0, 8);
  }, [query, all]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3 justify-between">
        <div className="flex items-center gap-2">
          {/* Breadcrumb */}
          <div className="text-sm text-muted">
            {focusPath.map((p, i) => (
              <span key={p.id}>
                <button className={`hover:underline ${i === focusPath.length-1 ? "text-foreground font-medium" : ""}`} onClick={() => setFocusId(p.id)}>{p.name}</button>
                {i < focusPath.length-1 ? " ▸ " : ""}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="h-4 w-4 absolute left-2 top-2.5 text-muted" />
            <input
              className="input pl-8 w-64"
              placeholder="Search name or title…"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            {query && results.length > 0 && (
              <div className="absolute z-30 mt-1 w-72 rounded-xl bg-white dark:bg-slate-900 border dark:border-slate-800 shadow-lg">
                {results.map(r => (
                  <button key={r.id} className="w-full text-left px-3 py-2 hover:bg-gray-50 dark:hover:bg-slate-800"
                    onClick={() => { setFocusId(r.id); setQuery(""); }}>
                    <div className="font-medium">{r.name}</div>
                    <div className="text-xs text-muted">{r.title}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
          <button className="icon-btn" onClick={expandAll} title="Expand all"><ZoomIn className="h-4 w-4" /></button>
          <button className="icon-btn" onClick={collapseAll} title="Collapse all"><ZoomOut className="h-4 w-4" /></button>
          <button className="icon-btn" title="Export (coming soon)"><Download className="h-4 w-4" /></button>
        </div>
      </div>

      <div className="card">
        <TreeLayer 
          nodes={[focusPath[focusPath.length-1]]} 
          collapsed={collapse} 
          setCollapsed={setCollapsed}
          focusId={focusId}
          setFocusId={setFocusId}
        />
      </div>
    </div>
  );
}
