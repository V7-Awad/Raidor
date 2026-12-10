"use client";

import { useId, useState } from "react";

export function PopulationLens() {
  const [probes, setProbes] = useState(0);
  const rangeId = useId();
  const total = 100 + probes;
  const good = total - 40;
  const rate = 100 * good / total;
  const passes = good * 1000 >= total * 999;
  return <figure className="evidence-exhibit">
    <figcaption>Denominator lab</figcaption>
    <div className="metric-readout"><strong>{rate.toFixed(3)}%</strong><span>{passes ? "Meets" : "Below"} 99.9% target</span></div>
    <div className="fraction-track" aria-hidden="true"><i style={{ width: rate + "%" }}/></div>
    <p>{good.toLocaleString("en-US")} successful / {total.toLocaleString("en-US")} accepted · 40 failures</p>
    <label htmlFor={rangeId}>Successful probes included <b>{probes.toLocaleString("en-US")}</b></label>
    <input id={rangeId} type="range" min="0" max="99900" step="100" value={probes} onChange={event => setProbes(event.currentTarget.valueAsNumber)}/>
    <div className="evidence-actions"><button onClick={() => setProbes(0)}>Checkout only</button><button onClick={() => setProbes(39900)}>Target boundary</button><button onClick={() => setProbes(99900)}>All traffic</button></div>
  </figure>;
}

const checks = [
  ["Archive digest", "Verified", "The restored bytes match the trusted manifest for the archive completed at 10:08 UTC."],
  ["Database structure", "Verified", "SQLite returns ok. Its pages and indexes pass the structural check."],
  ["Snapshot boundary", "Located", "The manifest places the snapshot cut at 10:00 UTC, after receipt 812."],
  ["Receipt journal", "Mismatch", "Receipt 813 was acknowledged at 10:06 UTC. The restored ledger has no matching row for its 2,500 cents."],
];

export function RecoveryReplay() {
  const [step, setStep] = useState(0);
  const [title, result, note] = checks[step];
  return <figure className="evidence-exhibit">
    <figcaption>Recovery drill · Evidence replay</figcaption>
    <div className="replay-rail" aria-hidden="true">{checks.map(([name], i) => <i key={name} className={i <= step ? "reached" : ""}/>)}</div>
    <div aria-live="polite" aria-atomic="true"><div key={step} className="replay-frame">
      <small>Check {step + 1} of {checks.length} · {result}</small><strong>{title}</strong><p>{note}</p>
    </div></div>
    <div className="evidence-actions"><button disabled={step === 0} onClick={() => setStep(step - 1)}>← Previous</button>
    <button onClick={() => setStep((step + 1) % checks.length)}>{step === checks.length - 1 ? "Replay from start" : "Reveal next check →"}</button></div>
  </figure>;
}
