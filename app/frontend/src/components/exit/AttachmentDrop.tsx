import { useRef } from "react";
import { Paperclip } from "lucide-react";

export default function AttachmentDrop({
  filename,
  onPick
}: {
  filename?: string;
  onPick: (name: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div className="rounded-xl border dark:border-slate-800 p-4 bg-white dark:bg-slate-900 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-lg bg-gray-100 dark:bg-slate-800 grid place-items-center"><Paperclip className="h-4 w-4" /></div>
        <div>
          <div className="text-sm font-medium">Resignation letter (PDF)</div>
          <div className="text-xs text-muted">{filename || "No file selected"}</div>
        </div>
      </div>
      <div>
        <input ref={inputRef} type="file" accept="application/pdf" className="hidden" onChange={(e)=>{
          const f = e.target.files?.[0];
          if (f) onPick(f.name);
        }}/>
        <button className="btn" onClick={()=>inputRef.current?.click()}>Choose File</button>
      </div>
    </div>
  );
}
