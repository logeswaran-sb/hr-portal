import type { OrgPerson } from "../components/org/OrgCard";

export const ORG_ROOT: OrgPerson = {
  id: "ceo",
  name: "Rose Reyes",
  title: "CEO",
  email: "rose.reyes@company.com",
  children: [
    {
      id: "dir1",
      name: "Ruby Griffin",
      title: "Director, Operations",
      email: "ruby.griffin@company.com",
      children: [
        { id: "mgr1", name: "Glen Patel", title: "Ops Manager" },
        { id: "mgr2", name: "Liu Wang", title: "Ops Manager" }
      ]
    },
    {
      id: "dir2",
      name: "Mildred Warren",
      title: "Director, Engineering",
      email: "mildred.warren@company.com",
      children: [
        { id: "mgr3", name: "Thomas Parker", title: "Eng Manager" },
        { id: "mgr4", name: "Daniel Carter", title: "Eng Manager" }
      ]
    },
    {
      id: "dir3",
      name: "Aaron Silva",
      title: "Director, Sales",
      email: "aaron.silva@company.com",
      children: [
        { id: "mgr5", name: "Priya Shah", title: "Sales Manager" },
        { id: "mgr6", name: "Jonas Meyer", title: "Sales Manager" }
      ]
    }
  ]
};

export function flatten(root: OrgPerson): OrgPerson[] {
  const out: OrgPerson[] = [];
  (function walk(n: OrgPerson) {
    out.push(n);
    n.children?.forEach(walk);
  })(root);
  return out;
}

export function findPath(root: OrgPerson, id: string): OrgPerson[] | null {
  const path: OrgPerson[] = [];
  function dfs(n: OrgPerson): boolean {
    path.push(n);
    if (n.id === id) return true;
    for (const c of n.children ?? []) {
      if (dfs(c)) return true;
    }
    path.pop();
    return false;
  }
  return dfs(root) ? path : null;
}
