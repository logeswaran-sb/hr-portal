import { useMemo, useState } from "react";
import ExitStepper from "../../components/exit/ExitStepper";
import ApprovalChain from "../../components/exit/ApprovalChain";
import AttachmentDrop from "../../components/exit/AttachmentDrop";
import { DEFAULT_DRAFT, EXIT_REASONS, APPROVAL_CHAIN } from "../../api/exit.mock";

type Draft = typeof DEFAULT_DRAFT;

const STEPS = ["Basics", "Handover", "Compliance", "Review & Submit"];

export default function ExitSubmit() {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>({ ...DEFAULT_DRAFT });
  const [submitted, setSubmitted] = useState(false);

  const canNext = useMemo(() => {
    if (step === 0) return !!draft.lastDay && !!draft.reason;
    if (step === 1) return (draft.handoverLinks.length > 0 || draft.knowledgeAreas.trim().length > 0);
    if (step === 2) return !!draft.policyAck;
    return true;
  }, [step, draft]);

  function onAddHandoverLink() {
    const url = prompt("Add handover link (URL)");
    if (url) setDraft(d => ({ ...d, handoverLinks: [...d.handoverLinks, url] }));
  }
  function onAddContact() {
    const who = prompt("Add handover contact (name or email)");
    if (who) setDraft(d => ({ ...d, handoverContacts: [...d.handoverContacts, who] }));
  }

  function next() { if (step < STEPS.length-1) setStep(step+1); }
  function back() { if (step > 0) setStep(step-1); }

  function submit() {
    // UI-only submit. Later: call POST /exits with payload
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold">Exit — Submit Request</h1>
        <div className="card max-w-2xl">
          <div className="text-sm">
            <div className="font-medium mb-2">Your resignation request has been submitted.</div>
            <p className="text-muted">Track progress in <span className="font-medium">My Exit Checklist</span>. Approvals proceed in the order below.</p>
          </div>
          <div className="mt-4">
            <ApprovalChain items={APPROVAL_CHAIN} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Exit — Submit Request</h1>

      <ExitStepper steps={STEPS} current={step} />

      {/* Step content */}
      {step === 0 && (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="card lg:col-span-2 space-y-4">
            <div>
              <label className="label">Proposed last working day <span className="text-rose-600">*</span></label>
              <input type="date" className="input" value={draft.lastDay}
                onChange={e=>setDraft(d=>({...d,lastDay:e.target.value}))} required/>
            </div>
            <div>
              <label className="label">Reason <span className="text-rose-600">*</span></label>
              <select className="input" value={draft.reason} onChange={e=>setDraft(d=>({...d,reason:e.target.value as Draft['reason']}))}>
                <option value="">Select reason</option>
                {EXIT_REASONS.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
              </select>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Notice period</label>
                <input className="input" placeholder="e.g., 30 days" value={draft.noticePeriod||""}
                  onChange={e=>setDraft(d=>({...d,noticePeriod:e.target.value}))}/>
              </div>
              <div>
                <label className="label">Working location</label>
                <input className="input" placeholder="e.g., Chennai, IN" value={draft.location||""}
                  onChange={e=>setDraft(d=>({...d,location:e.target.value}))}/>
              </div>
            </div>
            <div>
              <label className="label">Notes for manager / HR</label>
              <textarea className="input" rows={4} value={draft.notes}
                onChange={e=>setDraft(d=>({...d,notes:e.target.value}))}/>
            </div>
          </div>

          <div className="space-y-4">
            <ApprovalChain items={APPROVAL_CHAIN} />
            <div className="text-xs text-muted">Preview of the standard approval chain.</div>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="card lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <label className="label">Handover contacts</label>
              <button className="btn" onClick={onAddContact}>+ Add</button>
            </div>
            {draft.handoverContacts.length === 0 ? (
              <div className="text-sm text-muted">No contacts added.</div>
            ) : (
              <ul className="list-disc pl-6 text-sm">
                {draft.handoverContacts.map((c,i)=>(<li key={i}>{c}</li>))}
              </ul>
            )}

            <div className="flex items-center justify-between mt-4">
              <label className="label">Handover links (docs, runbooks, trackers)</label>
              <button className="btn" onClick={onAddHandoverLink}>+ Add</button>
            </div>
            {draft.handoverLinks.length === 0 ? (
              <div className="text-sm text-muted">No links added.</div>
            ) : (
              <ul className="list-disc pl-6 text-sm break-all">
                {draft.handoverLinks.map((l,i)=>(<li key={i}><a className="text-brand-700 hover:underline" href={l} target="_blank" rel="noreferrer">{l}</a></li>))}
              </ul>
            )}

            <div className="mt-2">
              <label className="label">Key knowledge areas</label>
              <textarea className="input" rows={4} placeholder="e.g., Timesheet module ownership, CI/CD pipeline, vendor contacts"
                value={draft.knowledgeAreas} onChange={e=>setDraft(d=>({...d,knowledgeAreas:e.target.value}))}/>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border dark:border-slate-800 p-4 bg-white dark:bg-slate-900">
              <div className="text-sm font-medium mb-2">Manager</div>
              <div className="text-sm">{draft.manager}</div>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <AttachmentDrop filename={draft.resignationLetterName} onPick={(name)=>setDraft(d=>({...d,resignationLetterName:name}))} />

            <div className="card space-y-2">
              <div className="text-sm font-medium">Asset return confirmations</div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={draft.assetConfirmations.laptop} onChange={e=>setDraft(d=>({...d,assetConfirmations:{...d.assetConfirmations,laptop:e.target.checked}}))} />
                Laptop & charger will be returned
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={draft.assetConfirmations.idCard} onChange={e=>setDraft(d=>({...d,assetConfirmations:{...d.assetConfirmations,idCard:e.target.checked}}))} />
                Company ID card will be returned
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={draft.assetConfirmations.accessories} onChange={e=>setDraft(d=>({...d,assetConfirmations:{...d.assetConfirmations,accessories:e.target.checked}}))} />
                All accessories (mouse, headset, etc.) will be returned
              </label>
            </div>

            <div className="rounded-xl border dark:border-slate-800 p-4 bg-white dark:bg-slate-900">
              <label className="flex items-start gap-2 text-sm">
                <input type="checkbox" checked={draft.policyAck} onChange={e=>setDraft(d=>({...d,policyAck:e.target.checked}))} />
                <span>I acknowledge the company's exit policy, data retention policy, and have read the FAQs.</span>
              </label>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border dark:border-slate-800 p-4 bg-white dark:bg-slate-900 text-xs text-muted">
              <div className="font-medium text-foreground mb-2">Compliance Notes</div>
              <ul className="list-disc pl-4 space-y-1">
                <li>Upload a signed resignation letter (PDF).</li>
                <li>Return all IT assets by your last working day.</li>
                <li>Ensure knowledge transfer is complete.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="card lg:col-span-2 space-y-3 text-sm">
            <div className="font-medium">Review</div>
            <div className="grid sm:grid-cols-2 gap-3">
              <Info label="Last day" value={draft.lastDay || "—"} />
              <Info label="Reason" value={(EXIT_REASONS.find(r=>r.value===draft.reason)?.label) || "—"} />
              <Info label="Notice period" value={draft.noticePeriod || "—"} />
              <Info label="Location" value={draft.location || "—"} />
              <Info label="Manager" value={draft.manager || "—"} />
              <Info label="Resignation letter" value={draft.resignationLetterName || "—"} />
            </div>
            <div>
              <div className="text-muted">Handover contacts</div>
              {draft.handoverContacts.length ? <ul className="list-disc pl-5">{draft.handoverContacts.map((c,i)=><li key={i}>{c}</li>)}</ul> : <div>—</div>}
            </div>
            <div>
              <div className="text-muted">Handover links</div>
              {draft.handoverLinks.length ? <ul className="list-disc pl-5 break-all">{draft.handoverLinks.map((l,i)=><li key={i}>{l}</li>)}</ul> : <div>—</div>}
            </div>
            <div>
              <div className="text-muted">Knowledge areas</div>
              <div>{draft.knowledgeAreas || "—"}</div>
            </div>
            <div className="pt-2">
              <label className="flex items-start gap-2">
                <input type="checkbox" checked={draft.policyAck} readOnly />
                <span className="text-muted">Policy acknowledgment confirmed</span>
              </label>
            </div>
          </div>

          <div className="space-y-4">
            <ApprovalChain items={APPROVAL_CHAIN} />
            <button className="btn-primary w-full" onClick={submit}>Submit Request</button>
          </div>
        </div>
      )}

      {/* Footer nav */}
      <div className="flex justify-between">
        <button className="btn" onClick={back} disabled={step===0}>Back</button>
        {step < 3 ? (
          <button className="btn-primary" onClick={next} disabled={!canNext}>Next</button>
        ) : null}
      </div>
    </div>
  );
}

function Info({label, value}:{label:string; value:string}){
  return (
    <div>
      <div className="text-muted">{label}</div>
      <div className="font-medium">{value}</div>
    </div>
  );
}
