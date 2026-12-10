"use client";

import { useState } from "react";

export function ClockExhibit() {
  const [utc, setUtc] = useState(false);
  return <figure className="clock-exhibit">
    <figcaption>Job A17 <span>Timestamp comparison</span></figcaption>
    <dl aria-live="polite">
      <div><dt>Gateway · accepted</dt><dd>{utc ? "09:00:00" : "11:00:00"} <small>{utc ? "UTC" : "+02:00"}</small></dd></div>
      <div><dt>Worker · finished</dt><dd>09:00:03 <small>{utc ? "UTC" : "+00:00"}</small></dd></div>
    </dl>
    <button type="button" aria-pressed={utc} onClick={() => setUtc(!utc)}>Show both in UTC</button>
  </figure>;
}
