export type HistoryRow = {
  id: string;
  weekStartISO: string;
  submittedAt?: string;
  totalHours: number;
  status: "draft"|"submitted"|"approved"|"rejected";
};
const data: HistoryRow[] = [
  { id: "w-2025-35", weekStartISO: "2025-09-01", submittedAt: "2025-09-07T17:42:00Z", totalHours: 40, status: "approved" },
  { id: "w-2025-34", weekStartISO: "2025-08-25", submittedAt: "2025-08-31T18:10:00Z", totalHours: 38, status: "rejected" },
  { id: "w-2025-33", weekStartISO: "2025-08-18", submittedAt: "2025-08-24T17:30:00Z", totalHours: 40, status: "approved" },
  { id: "w-2025-32", weekStartISO: "2025-08-11", totalHours: 32, status: "draft" },
];
export async function listHistory(): Promise<HistoryRow[]> {
  await new Promise(r => setTimeout(r, 200));
  return data;
}
