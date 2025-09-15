type Day = 'Mon'|'Tue'|'Wed'|'Thu'|'Fri'|'Sat'|'Sun';
export default function WeekdayPicker({value, onChange}:{value:Day[]; onChange:(v:Day[])=>void}){
  const days: Day[] = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  function toggle(d: Day){
    const exists = value.includes(d);
    onChange(exists ? value.filter(x=>x!==d) : [...value, d]);
  }
  return (
    <div className="flex flex-wrap gap-2">
      {days.map(d=>(
        <button key={d} type="button"
          onClick={()=>toggle(d)}
          className={`px-3 py-1 border rounded ${value.includes(d)?'bg-indigo-50 border-indigo-300':'bg-white'}`}>
          {d}
        </button>
      ))}
    </div>
  );
}
