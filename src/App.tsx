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
    ["Review next steps", "Confirm any remaining restrictions and next steps with your surgical team."]
  ] }
];
const storageKey = "mgmt-recovery-demo-v1";
type Progress = Record<string, boolean>;
function load(): Progress {
  try { return JSON.parse(localStorage.getItem(storageKey) || "{}") || {}; } catch { return {}; }
}
export default function App() {
  const [procedure, setProcedure] = useState("");
  const [checks, setChecks] = useState<Progress>(load);
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const change = () => { setHash(location.hash); window.scrollTo(0,0); };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => { try { localStorage.setItem(storageKey, JSON.stringify(checks)); } catch {} }, [checks]);
  const selected = procedures.find(p => p.id === procedure);
  if (!selected) return <>
    <div className="banner" style={{background:"#8bd4cb"}} />
    <form className="auth" onSubmit={e => { e.preventDefault(); const value = new FormData(e.currentTarget).get("procedure"); if (typeof value === "string" && procedures.some(p => p.id === value)) { location.hash = "#/"; setProcedure(value); } }}>
      <h1>Choose your surgery</h1>
      <fieldset><legend>Select your procedure</legend>
        {procedures.map(p => <label key={p.id} className="pick" style={{borderColor:"#277d83"}}><input type="radio" name="procedure" value={p.id} required/><span className="dot" style={{background:"#277d83"}}/>{p.name}</label>)}
      </fieldset>
      <button type="submit">View my roadmap</button>
    </form>
    </>;
  const d: Diagnosis = { id: selected.id, name: selected.name, subtitle: "Your interactive surgery recovery guide", color: "#8bd4cb",
    steps: stages.map((s, i) => ({ title: s.title, color: s.color, items: s.items.map(([label], j) => ({ label, category: i + "-" + j })) })) };
  const index = Number(hash.match(/^#\/step\/(\d+)$/)?.[1]) - 1;
  const stage = stages[index];
  const key = (i: number,j: number) => procedure + ":" + i + ":" + j;
  return <>
    {stage ? <main className="roadmap step">
      <div className="banner" style={{background:d.color}} />
      <a className="back" href="#/">Back to recovery roadmap</a>
      <h1 style={{color:stage.color}}><span className="badge" style={{background:stage.color}}>{index+1}</span>{stage.title}</h1>
      {index === 2 && <p className="subtitle">{selected.focus}</p>}
      <p>Follow your surgical team’s instructions for your specific recovery.</p>
      <ul className="items">{stage.items.map(([label,description],j) => <li key={label} style={{borderColor:stage.color,padding:18}}>
        <strong>{label}</strong><p>{description}</p>
        <label><input type="checkbox" checked={!!checks[key(index,j)]} onChange={e => setChecks(old => ({...old,[key(index,j)]:e.target.checked}))}/> Mark as reviewed</label>
      </li>)}</ul>
      {index < stages.length-1 && <p><a href={"#/step/"+(index+2)}>Next stage →</a></p>}
    </main> : <Roadmap d={d}/>}
    <nav aria-label="Recovery navigation"><a href="#/">Roadmap</a><button type="button" onClick={() => {setProcedure("");location.hash = "#/";}}>Change surgery</button></nav>
  </>;
}
