export type Holiday = { date:string; name:string };
export default function HolidayTable({items, onChange}:{items:Holiday[]; onChange:(v:Holiday[])=>void}){
  function add(){
    const date = prompt("Holiday date (YYYY-MM-DD)");
    const name = date ? prompt("Holiday name") : null;
    if(date && name){
      onChange([...(items||[]), {date, name}]);
    }
  }
  function remove(i:number){
    const arr=[...items]; arr.splice(i,1); onChange(arr);
  }
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium">Company Holidays</h3>
        <button type="button" className="px-3 py-1.5 border rounded" onClick={add}>Add</button>
      </div>
      <table className="min-w-full text-sm">
        <thead className="text-gray-600">
          <tr><th className="px-2 py-1 text-left">Date</th><th className="px-2 py-1 text-left">Name</th><th></th></tr>
        </thead>
        <tbody>
          {(items||[]).length===0 && <tr><td colSpan={3} className="px-2 py-3 text-gray-400">No holidays configured.</td></tr>}
          {(items||[]).map((h,i)=>(
            <tr key={i} className="border-t">
              <td className="px-2 py-1">{h.date}</td>
              <td className="px-2 py-1">{h.name}</td>
              <td className="px-2 py-1 text-right"><button type="button" className="px-2 py-1 border rounded" onClick={()=>remove(i)}>Remove</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
