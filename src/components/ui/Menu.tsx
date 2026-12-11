"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";

const links = [
  { label: "Home", href: "/", prefetch: true },
  { label: "Write-ups", href: "/writeups", prefetch: true },
  { label: "Playbooks", href: "/playbooks", prefetch: "auto" },
  { label: "Projects", href: "/projects", prefetch: true },
  { label: "Themes", href: "/themes", prefetch: true },
  { label: "About", href: "/about", prefetch: true },
] as const;

export function Menu() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    firstLink.current?.focus();

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const controls = dialog.current?.querySelectorAll<HTMLElement>("button, a[href]");
      if (!controls?.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  return (
    <>
      <button ref={trigger} type="button" className="menu-trigger" aria-label="Open navigation" aria-expanded={open} onClick={() => setOpen(true)}>
        <span className="menu-bars" aria-hidden="true"><i/><i/><i/></span>
      </button>
      {pending && <span className="menu-nav-status" role="status">Loading page…</span>}
      {open && (
        <div ref={dialog} className="menu-overlay" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <button type="button" className="menu-close" aria-label="Close navigation" onClick={() => {
            setOpen(false);
            trigger.current?.focus();
          }}>×</button>
          <nav className="menu-panel">
            {links.map(({ label, href, prefetch }, index) => (
              <Link key={href} href={href} prefetch={prefetch} ref={index === 0 ? firstLink : undefined} onNavigate={event => {
                event.preventDefault();
                setOpen(false);
                startTransition(() => router.push(href));
              }}>{label}</Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
