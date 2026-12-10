"use client";

import { useEffect } from "react";

export function GlobalEffects() {
  useEffect(() => {
    let previousTitle = document.title;
    const onVisibilityChange = () => {
      if (document.hidden) {
        previousTitle = document.title;
        document.title = "I see you 👀 — Raidor";
      } else {
        document.title = previousTitle;
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  return <>
    <div className="theme-atmosphere" aria-hidden="true"/>
    <div className="grain" aria-hidden="true"/>
    <div className="seams" aria-hidden="true"/>
  </>;
}
