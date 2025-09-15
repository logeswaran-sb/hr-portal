type Day = 'Mon'|'Tue'|'Wed'|'Thu'|'Fri'|'Sat'|'Sun';
export default function TimeCutoffPicker({day, time, onChange}:{day:Day; time:string; onChange:(d:Day,t:string)=>void}){
  const days: Day[] = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  return (
    <div className="flex items-center gap-2">
      <select className="border rounded px-3 py-2" value={day} onChange={(e)=>onChange(e.target.value as Day, time)}>
        {days.map(d=>(<option key={d} value={d}>{d}</option>))}
      </select>
      <input className="border rounded px-3 py-2" type="time" value={time} onChange={(e)=>onChange(day, e.target.value)} />
    </div>
  );
}
