import { useState } from "react";
import Roadmap from "./Roadmap";
import type { Diagnosis } from "./data";
import { useEffect } from "react";

// Fictional clinic handouts for demonstration only; clinician review required.
const procedures = [
  {
    "id": "knee",
    "name": "Knee arthroscopy",
    "stages": [
      {
        "title": "Before surgery",
        "color": "#277d83",
        "items": [
          [
            "Food and drink",
            "For this sample adult pathway, finish solid food and milk at least 8 hours before arrival. Stop clear liquids 2 hours before arrival unless your anesthesia team gives you a different cutoff. Water, plain tea and black coffee count as clear liquids; milk and smoothies do not. If you eat or drink after your cutoff, tell our nurse before the procedure."
          ],
          [
            "Medication preparation",
            "Bring a list of prescriptions, supplements and allergies. Our pre-op nurse must confirm any changes to blood thinners, diabetes medicines or other prescriptions. Do not stop them on your own."
          ],
          [
            "Check-in and transportation",
            "Bring photo ID, insurance card and your medication list to the reception desk. Arrange an adult to drive you home and stay with you if you receive sedation. Wear loose clothing and leave valuables at home."
          ],
          [
            "Prepare your knee recovery area",
            "Clear rugs and cords from your walking route. Set up a chair with room to elevate your leg, a wrapped cold pack and your prescribed walking aid. Bring crutches if our team has already fitted them."
          ]
        ]
      },
      {
        "title": "Discharge day",
        "color": "#3979a8",
        "items": [
          [
            "Walking out safely",
            "Before leaving, practice using your crutches with our nurse. Your weight-bearing status depends on whether we repaired tissue or only removed damaged tissue; use the status printed on your discharge sheet."
          ],
          [
            "Pain and swelling",
            "Rest with your leg supported and use a cold pack wrapped in a towel for up to 20 minutes at a time if permitted. Take only the medicines and doses listed on your prescription."
          ],
          [
            "Protect the dressing",
            "Keep the knee dressing clean and dry. Leave it in place until the removal time recorded by our nurse."
          ]
        ]
      },
      {
        "title": "Recovering at home",
        "color": "#7659a0",
        "items": [
          [
            "Incision care",
            "Wash hands before touching the dressing. Do not soak the knee or pick at sutures. Once dressing removal is authorized, check for spreading redness, drainage or increasing swelling."
          ],
          [
            "Walking and exercises",
            "Use your prescribed crutches and brace. Perform only the exercises taught by our physiotherapist; avoid twisting, running and squatting until cleared."
          ],
          [
            "When to seek help",
            "Contact the surgical team promptly for increasing redness, fever, drainage, new calf pain or swelling, or uncontrolled pain. Call 911 for chest pain or trouble breathing."
          ]
        ]
      },
      {
        "title": "Follow-up",
        "color": "#9a652d",
        "items": [
          [
            "First postoperative visit",
            "Bring your discharge sheet and medication list. We will inspect the incisions, assess swelling and review the walking restrictions. Use the appointment date on your discharge sheet."
          ],
          [
            "Physical therapy",
            "Bring the exercise handout and your brace or crutches to therapy. Your therapist will progress motion and strength according to the operation performed."
          ],
          [
            "Return to daily activities",
            "Do not drive until cleared and able to control the vehicle safely. Discuss stairs, work duties and sports at your follow-up."
          ]
        ]
      }
    ]
  },
  {
    "id": "cataract",
    "name": "Cataract surgery",
    "stages": [
      {
        "title": "Before surgery",
        "color": "#277d83",
        "items": [
          [
            "Food and drink",
            "For this sample adult pathway, finish solid food and milk at least 8 hours before arrival. Stop clear liquids 2 hours before arrival unless your anesthesia team gives you a different cutoff. Water, plain tea and black coffee count as clear liquids; milk and smoothies do not. If you eat or drink after your cutoff, tell our nurse before the procedure."
          ],
          [
            "Medication preparation",
            "Bring a list of prescriptions, supplements and allergies. Our pre-op nurse must confirm any changes to blood thinners, diabetes medicines or other prescriptions. Do not stop them on your own."
          ],
          [
            "Check-in and transportation",
            "Bring photo ID, insurance card and your medication list to the reception desk. Arrange an adult to drive you home and stay with you if you receive sedation. Wear loose clothing and leave valuables at home."
          ],
          [
            "Prepare your eye",
            "On surgery morning, leave contact lenses, eye makeup and facial creams off. Bring your glasses and any prescribed eye drops."
          ]
        ]
      },
      {
        "title": "Discharge day",
        "color": "#3979a8",
        "items": [
          [
            "Protect the operated eye",
            "Keep the protective shield in place for the period printed on your discharge sheet. Do not rub or press the eye."
          ],
          [
            "Use prescribed eye drops",
            "Wash hands, tilt your head back and pull down the lower eyelid. Place the prescribed drop into the pocket without touching the bottle tip to your eye. Follow the printed medication schedule."
          ],
          [
            "Travel home",
            "Your vision may be blurry after surgery. Have your escort take you home; do not drive yourself."
          ]
        ]
      },
      {
        "title": "Recovering at home",
        "color": "#7659a0",
        "items": [
          [
            "Keep the eye clean",
            "Avoid getting soap or shampoo directly into the operated eye. Do not rub it or swim until cleared. Wear the shield while sleeping for the duration specified by our ophthalmologist."
          ],
          [
            "Daily activity",
            "Reading and watching television are fine if comfortable. Avoid strenuous lifting or activities that risk hitting the eye until cleared."
          ],
          [
            "Urgent eye symptoms",
            "Contact the ophthalmology team immediately for worsening eye pain, sudden loss of vision, new flashes, many new floaters or a curtain across your vision. Seek emergency eye care if you cannot reach the team."
          ]
        ]
      },
      {
        "title": "Follow-up",
        "color": "#9a652d",
        "items": [
          [
            "Eye examination",
            "Attend the postoperative appointment listed on your discharge sheet. Bring every eye-drop bottle so our team can verify the regimen."
          ],
          [
            "Medication schedule",
            "Continue the prescribed drops until our ophthalmologist changes or stops them. Do not reuse another person's drops."
          ],
          [
            "Glasses and driving",
            "Wait for clearance before driving. We will assess healing and tell you when to arrange a new glasses prescription."
          ]
        ]
      }
    ]
  },
  {
    "id": "hernia",
    "name": "Inguinal hernia repair",
    "stages": [
      {
        "title": "Before surgery",
        "color": "#277d83",
        "items": [
          [
            "Food and drink",
            "For this sample adult pathway, finish solid food and milk at least 8 hours before arrival. Stop clear liquids 2 hours before arrival unless your anesthesia team gives you a different cutoff. Water, plain tea and black coffee count as clear liquids; milk and smoothies do not. If you eat or drink after your cutoff, tell our nurse before the procedure."
          ],
          [
            "Medication preparation",
            "Bring a list of prescriptions, supplements and allergies. Our pre-op nurse must confirm any changes to blood thinners, diabetes medicines or other prescriptions. Do not stop them on your own."
          ],
          [
            "Check-in and transportation",
            "Bring photo ID, insurance card and your medication list to the reception desk. Arrange an adult to drive you home and stay with you if you receive sedation. Wear loose clothing and leave valuables at home."
          ],
          [
            "Prepare your home",
            "Place frequently used items at waist height. Arrange help with groceries, laundry and lifting children or pets during early recovery."
          ]
        ]
      },
      {
        "title": "Discharge day",
        "color": "#3979a8",
        "items": [
          [
            "Getting up safely",
            "Roll onto your side, lower your legs and push up using your arms. Take short assisted walks once our nurse clears you."
          ],
          [
            "Pain and meals",
            "Use your prescribed pain plan. Start with small amounts of food and fluids as tolerated after anesthesia, unless you were given a different diet."
          ],
          [
            "Incision protection",
            "Leave the dressing or skin adhesive in place as directed on your discharge sheet. Do not peel the adhesive or apply ointment unless prescribed."
          ]
        ]
      },
      {
        "title": "Recovering at home",
        "color": "#7659a0",
        "items": [
          [
            "Wound care",
            "Wash hands before handling the incision. When showering is authorized, let water run gently over the area and pat dry. Avoid soaking until the wound has healed and you have clearance."
          ],
          [
            "Walking and lifting",
            "Take short gentle walks and increase them as comfortable. Avoid heavy lifting and straining until your surgeon clears you; arrange help with heavy household tasks."
          ],
          [
            "Bowel care and warning signs",
            "Drink fluids if permitted and eat fiber as tolerated. Follow any prescribed bowel regimen. Contact the surgical team for persistent vomiting, worsening abdominal pain, fever, spreading redness, drainage or inability to urinate. Call 911 for severe breathing trouble or chest pain."
          ]
        ]
      },
      {
        "title": "Follow-up",
        "color": "#9a652d",
        "items": [
          [
            "Postoperative examination",
            "Attend the date printed on your discharge sheet. We will examine the wound and check pain, swelling and bowel function."
          ],
          [
            "Work and exercise",
            "Discuss your job's lifting requirements at follow-up. Do not resume heavy lifting or strenuous exercise before clearance."
          ],
          [
            "Longer-term recovery",
            "Report a new bulge, worsening discomfort or persistent swelling to our surgical team. Continue gradually increasing activity within your restrictions."
          ]
        ]
      }
    ]
  }
];
const storageKey = "mgmt-recovery-demo-v2";
type Progress = Record<string, boolean>;
function load(): Progress {
  try { return JSON.parse(localStorage.getItem(storageKey) || "{}") || {}; } catch { return {}; }
}
export default function App() {
  const [procedure, setProcedure] = useState("");
  const [checks, setChecks] = useState<Progress>(load);
  const [hash, setHash] = useState(location.hash);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  useEffect(() => { setExpanded({}); }, [hash, procedure]);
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
      <p className="subtitle">Harborview Day Surgery · Fictional clinic</p>
      <h1>Choose your surgery</h1>
      <fieldset><legend>Select your procedure</legend>
        {procedures.map(p => <label key={p.id} className="pick" style={{borderColor:"#277d83"}}><input type="radio" name="procedure" value={p.id} required/><span className="dot" style={{background:"#277d83"}}/>{p.name}</label>)}
      </fieldset>
      <button type="submit">View my roadmap</button>
    </form>
    </>;
  const stages = selected.stages;
  const d: Diagnosis = { id: selected.id, name: selected.name, subtitle: "Harborview Day Surgery · Sample patient guide", color: "#8bd4cb",
    steps: stages.map((s, i) => ({ title: s.title, color: s.color, items: s.items.map(([label], j) => ({ label, category: i + "-" + j })) })) };
  const index = Number(hash.match(/^#\/step\/(\d+)$/)?.[1]) - 1;
  const stage = stages[index];
  const key = (i: number,j: number) => procedure + ":" + i + ":" + j;
  return <>
    {stage ? <main className="roadmap step">
      <div className="banner" style={{background:d.color}} />
      <a className="back" href="#/">Back to recovery roadmap</a>
      <h1 style={{color:stage.color}}><span className="badge" style={{background:stage.color}}>{index+1}</span>{stage.title}</h1>
      <p className="subtitle">Harborview Day Surgery · Sample instructions</p>
      <ul className="items">{stage.items.map(([label,description],j) => {
        const id = key(index,j);
        const open = !!expanded[id];
        return <li key={id} style={{borderColor:stage.color}}>
          <div style={{display:"flex",alignItems:"center",gap:4,paddingRight:18}}>
            <button type="button" className="item" aria-expanded={open}
              onClick={() => setExpanded(old => ({...old,[id]:!old[id]}))}>
              <strong>{label}</strong><span className="chev" aria-hidden="true"/>
            </button>
            <input type="checkbox" aria-label={label + " — mark as reviewed"}
              style={{width:20,height:20,flexShrink:0,accentColor:stage.color,cursor:"pointer"}}
              checked={!!checks[id]} onChange={e => setChecks(old => ({...old,[id]:e.target.checked}))}/>
          </div>
          {open && <p className="hint" style={{lineHeight:1.55,color:"#4a4a4a"}}>{description}</p>}
        </li>;
      })}</ul>
      {index < stages.length-1 && <p><a href={"#/step/"+(index+2)}>Next stage →</a></p>}
    </main> : <Roadmap d={d}/>}
    <nav aria-label="Recovery navigation"><a href="#/">Roadmap</a><button type="button" onClick={() => {setProcedure("");location.hash = "#/";}}>Change surgery</button></nav>
  </>;
}
