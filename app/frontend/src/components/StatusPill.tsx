type Props = { status: "draft"|"submitted"|"approved"|"rejected"|"in-progress"|"done"; };
const colors: Record<Props["status"], string> = {
  draft: "bg-gray-500",
  submitted: "bg-indigo-600",
  approved: "bg-green-600",
  rejected: "bg-red-600",
  "in-progress": "bg-amber-600",
  done: "bg-emerald-600",
};
export default function StatusPill({ status }: Props) {
  return <span className={"inline-block text-white text-xs px-2 py-0.5 rounded " + colors[status]}>{status}</span>;
}
