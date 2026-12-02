import { useState } from "react";
import Roadmap from "./Roadmap";
import type { Diagnosis } from "./data";
import { useEffect } from "react";

const procedures = [
  { id: "knee", name: "Knee arthroscopy", focus: "Ask about weight-bearing, crutches, and physical therapy." },
  { id: "cataract", name: "Cataract surgery", focus: "Review your eye-drop schedule, eye protection, and vision-related restrictions with your clinic." },
  { id: "hernia", name: "Hernia repair", focus: "Ask about lifting restrictions, incision care, and returning to work." },
];
const stages = [
  { title: "Before surgery", color: "#277d83", items: [
    ["Confirm your instructions", "Review your clinic's fasting and medication instructions. Ask before changing any medication."],
    ["Arrange your ride", "Confirm transportation and whether someone needs to stay with you."],
    ["Prepare your home", "Gather the supplies recommended by your clinic and keep contact information accessible."]
  ] },
  { title: "Discharge day", color: "#3979a8", items: [
    ["Review your discharge plan", "Ask your care team to explain your written instructions and any restrictions."],
    ["Understand your medications", "Confirm the prescribed dose, schedule, and whom to call with questions."],
    ["Know who to contact", "Save your clinic's daytime and after-hours contact information."]
  ] },
  { title: "Recovering at home", color: "#7659a0", items: [
    ["Care for the surgical site", "Follow the dressing, bathing, or eye-care instructions provided by your surgical team."],
    ["Activity and rest", "Follow your specific activity restrictions and ask before increasing activity."],
    ["Recognize warning signs", "Review the warning signs listed in your discharge paperwork. For severe breathing difficulty, chest pain, or another emergency, call 911."]
  ] },
  { title: "Follow-up", color: "#9a652d", items: [
    ["Confirm your appointment", "Check when and where your follow-up is scheduled."],
    ["Prepare your questions", "Write down questions about recovery, medications, and returning to usual activities."],
    ["Share brochure feedback", "Tell us whether this guide was easy to understand. This is not a medical check-in."]
  ] }
];
const storageKey = "mgmt-recovery-demo-v1";
type Progress = Record<string, boolean>;
function load(): Progress {
  try { return JSON.parse(localStorage.getItem(storageKey) || "{}") || {}; } catch { return {}; }
}
export default function App() {
  const [procedure, setProcedure] = useState(procedures[0].id);
  const [checks, setChecks] = useState<Progress>(load);
  const [hash, setHash] = useState(location.hash);
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);
  useEffect(() => {
    const change = () => { setHash(location.hash); window.scrollTo(0,0); };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => { try { localStorage.setItem(storageKey, JSON.stringify(checks)); } catch {} }, [checks]);
  const selected = procedures.find(p => p.id === procedure)!;
  const d: Diagnosis = { id: selected.id, name: selected.name, subtitle: "Your interactive surgery recovery guide", color: "#8bd4cb",
    steps: stages.map((s, i) => ({ title: s.title, color: s.color, items: s.items.map(([label], j) => ({ label, category: i + "-" + j })) })) };
  const index = Number(hash.match(/^#\\/step\\/(\\d+)$/)?.[1]) - 1;
  const stage = stages[index];
  const key = (i: number,j: number) => procedure + ":" + i + ":" + j;
  const count = stages.reduce((sum,s,i) => sum + s.items.filter((_,j) => checks[key(i,j)]).length,0);
  return <>
    <header style={{maxWidth:640,margin:"auto",padding:"20px"}}>
      <strong style={{color:"#277d83"}}>Recovery Guide · MGMT 160 demo</strong>
      <p>This educational prototype does not replace your surgeon's instructions. No clinic is monitoring this app.</p>
      <label>Choose a procedure<br/><select value={procedure} onChange={e => { setProcedure(e.target.value); location.hash = "#/"; }} style={{font:"inherit",padding:12,width:"100%",borderRadius:10}}>
        {procedures.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select></label>
      <p>{selected.focus}</p>
      <p>{count} of 12 topics reviewed</p>
      <progress value={count} max={12} style={{width:"100%"}} aria-label="Topics reviewed"/>
    </header>
    {stage ? <main className="roadmap step">
      <a className="back" href="#/">Back to recovery roadmap</a>
      <h1 style={{color:stage.color}}>{stage.title}</h1>
      <ul className="items">{stage.items.map(([label,description],j) => <li key={label} style={{borderColor:stage.color,padding:18}}>
        <strong>{label}</strong><p>{description}</p>
        <label><input type="checkbox" checked={!!checks[key(index,j)]} onChange={e => setChecks(old => ({...old,[key(index,j)]:e.target.checked}))}/> Mark as reviewed</label>
      </li>)}</ul>
      {index < stages.length-1 && <p><a href={"#/step/"+(index+2)}>Next stage →</a></p>}
    </main> : <Roadmap d={d}/>}
    <section className="roadmap">
      <h2>Brochure feedback</h2>
      <p>Optional demo feedback about the guide only. Do not enter medical or identifying information.</p>
      <form onSubmit={e => {e.preventDefault();setSubmitted(true);}}>
        <label>Was the guide easy to understand? <select required value={feedback} onChange={e => {setFeedback(e.target.value);setSubmitted(false);}}><option value="">Choose</option><option>Yes</option><option>Somewhat</option><option>No</option></select></label>
        <p><button className="small-action" type="submit">Submit demo feedback</button></p>
        {submitted && <p role="status">Thank you. This demo does not send feedback to a clinic.</p>}
      </form>
      <p>Review progress is saved on this device only. <button className="link" onClick={() => setChecks({})}>Clear progress</button></p>
    </section>
  </>;
}
