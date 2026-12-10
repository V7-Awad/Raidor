"use client";

import { useEffect, useState } from "react";

const seenKey = "raidor-mobile-desktop-note-seen";
const mobileQuery = "(max-width: 700px), (max-width: 1100px) and (hover: none) and (pointer: coarse)";

export function MobileDesktopNote() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.matchMedia(mobileQuery).matches) return;

    let dismissTimer: number | undefined;
    const showTimer = window.setTimeout(() => {
      try {
        if (window.localStorage.getItem(seenKey)) return;
        window.localStorage.setItem(seenKey, "1");
      } catch {
        // The notice still works when browser storage is unavailable.
      }
      setVisible(true);
      dismissTimer = window.setTimeout(() => setVisible(false), 6000);
    }, 250);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(dismissTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="mobile-desktop-note">
      <p role="status">For the best experience, open Raidor on a laptop or desktop.</p>
      <button type="button" aria-label="Dismiss message" onClick={() => setVisible(false)}>×</button>
    </div>
  );
}
