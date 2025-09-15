export type TimesheetEntry = {
  id: string;
  project?: string;
  task?: string;
  mon?: number; tue?: number; wed?: number; thu?: number; fri?: number; sat?: number; sun?: number;
};
export type TimesheetWeek = {
  weekStartISO: string; // yyyy-mm-dd (Monday)
  status: "draft" | "submitted";
  entries: TimesheetEntry[];
};

let store: Record<string, TimesheetWeek> = {};

export async function getWeek(weekStartISO: string): Promise<TimesheetWeek> {
  if (!store[weekStartISO]) {
    store[weekStartISO] = {
      weekStartISO,
      status: "draft",
      entries: [
        { id: "e1", project: "P-100", task: "UI", mon: 8, tue: 8, wed: 6, thu: 6, fri: 4 },
      ]
    };
  }
  return JSON.parse(JSON.stringify(store[weekStartISO]));
}

export async function saveWeek(week: TimesheetWeek) {
  store[week.weekStartISO] = JSON.parse(JSON.stringify(week));
  return { ok: true };
}

export async function submitWeek(weekStartISO: string) {
  const w = await getWeek(weekStartISO);
  w.status = "submitted";
  await saveWeek(w);
  return { ok: true };
}
