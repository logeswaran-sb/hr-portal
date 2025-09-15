
import React, { useState } from "react";

type HoursRule = {
  minDaily: number;
  maxDaily: number;
  weekStart: number; // 0 = Sunday
  requireCommentOver: number; // minutes/day
  overtimeApproval: boolean;
};

type SubmissionRule = {
  cutoffDay: number; // 0-6
  cutoffTime: string; // "23:59"
  reminderDay: number; // 0-6
  reminderTime: string; // "16:00"
};

const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

const NumberField: React.FC<{
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (v: number) => void;
}> = ({ label, value, min = 0, max, step = 1, onChange }) => {
  return (
    <label className="block space-y-1">
      <span className="text-sm text-gray-600">{label}</span>
      <input
        type="number"
        className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:outline-none"
        value={Number.isFinite(value) ? value : 0}
        min={min}
        max={max}
        step={step}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          const v = Number(e.currentTarget.value || 0);
          onChange(Number.isNaN(v) ? 0 : v);
        }}
      />
    </label>
  );
};

const ToggleField: React.FC<{
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}> = ({ label, checked, onChange }) => {
  return (
    <label className="flex items-center gap-3">
      <input
        type="checkbox"
        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
        checked={checked}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.currentTarget.checked)}
      />
      <span className="text-sm text-gray-700">{label}</span>
    </label>
  );
};

const SelectDay: React.FC<{
  label: string;
  value: number;
  onChange: (v: number) => void;
}> = ({ label, value, onChange }) => {
  return (
    <label className="block space-y-1">
      <span className="text-sm text-gray-600">{label}</span>
      <select
        className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:outline-none"
        value={value}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onChange(Number(e.currentTarget.value))}
      >
        {days.map((d, i) => (
          <option key={d} value={i}>
            {d}
          </option>
        ))}
      </select>
    </label>
  );
};

const TimeField: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
}> = ({ label, value, onChange }) => {
  return (
    <label className="block space-y-1">
      <span className="text-sm text-gray-600">{label}</span>
      <input
        type="time"
        className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:outline-none"
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.currentTarget.value)}
      />
    </label>
  );
};

const Card: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
    <div className="mb-4 text-base font-semibold text-gray-900">{title}</div>
    {children}
  </div>
);

export default function TimesheetConfig() {
  const [rules, setRules] = useState<HoursRule>({
    minDaily: 0,
    maxDaily: 12,
    weekStart: 1,
    requireCommentOver: 480,
    overtimeApproval: true,
  });

  const [submit, setSubmit] = useState<SubmissionRule>({
    cutoffDay: 0,
    cutoffTime: "23:59",
    reminderDay: 5,
    reminderTime: "16:00",
  });

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-semibold text-gray-900">Timesheet — Configuration</h1>
      <p className="text-sm text-gray-600">
        Configure week rules, daily min/max hours, comment policy, overtime approval and submission deadlines.
        (UI only — no backend yet.)
      </p>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card title="Policies">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <SelectDay
              label="Week starts on"
              value={rules.weekStart}
              onChange={(v) => setRules({ ...rules, weekStart: v })}
            />
            <ToggleField
              label="Overtime requires approval"
              checked={rules.overtimeApproval}
              onChange={(v) => setRules({ ...rules, overtimeApproval: v })}
            />
            <NumberField
              label="Min hours / day"
              value={rules.minDaily}
              min={0}
              max={24}
              step={0.25}
              onChange={(v) => setRules({ ...rules, minDaily: v })}
            />
            <NumberField
              label="Max hours / day"
              value={rules.maxDaily}
              min={0}
              max={24}
              step={0.25}
              onChange={(v) => setRules({ ...rules, maxDaily: v })}
            />
            <NumberField
              label="Require comment if over (minutes/day)"
              value={rules.requireCommentOver}
              min={0}
              step={15}
              onChange={(v) => setRules({ ...rules, requireCommentOver: v })}
            />
          </div>
        </Card>

        <Card title="Submission & Reminders">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <SelectDay
              label="Weekly cutoff day"
              value={submit.cutoffDay}
              onChange={(v) => setSubmit({ ...submit, cutoffDay: v })}
            />
            <TimeField
              label="Cutoff time"
              value={submit.cutoffTime}
              onChange={(v) => setSubmit({ ...submit, cutoffTime: v })}
            />
            <SelectDay
              label="Reminder day"
              value={submit.reminderDay}
              onChange={(v) => setSubmit({ ...submit, reminderDay: v })}
            />
            <TimeField
              label="Reminder time"
              value={submit.reminderTime}
              onChange={(v) => setSubmit({ ...submit, reminderTime: v })}
            />
          </div>
        </Card>
      </div>

      <div className="flex gap-3">
        <button
          className="rounded-xl bg-indigo-600 px-4 py-2 text-white shadow hover:bg-indigo-500"
          onClick={() => {
            // Placeholder save feedback
            alert("Saved locally (UI only).\n\n" + JSON.stringify({ rules, submit }, null, 2));
          }}
        >
          Save
        </button>
        <button
          className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-gray-900 hover:bg-gray-50"
          onClick={() => {
            setRules({ minDaily: 0, maxDaily: 12, weekStart: 1, requireCommentOver: 480, overtimeApproval: true });
            setSubmit({ cutoffDay: 0, cutoffTime: "23:59", reminderDay: 5, reminderTime: "16:00" });
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
