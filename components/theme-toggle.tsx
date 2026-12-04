"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const desired = useRef(false);
  const running = useRef<ViewTransition | null>(null);
  const revision = useRef(0);

  useEffect(() => {
    desired.current = document.documentElement.dataset.theme === "dark";
    setDark(desired.current);
    return () => {
      revision.current++;
      running.current?.skipTransition();
      document.documentElement.removeAttribute("data-wipe");
    };
  }, []);

  function toggle(button: HTMLButtonElement) {
    const root = document.documentElement;
    const next = !desired.current;
    desired.current = next;
    const version = ++revision.current;
    running.current?.skipTransition();
    running.current = null;
    delete root.dataset.wipe;

    function apply() {
      if (version !== revision.current) return;
      root.dataset.theme = next ? "dark" : "light";
      setDark(next);
      try { localStorage.setItem("aprilia-theme", root.dataset.theme); } catch {
        // Keep the current page usable when browser storage is disabled.
      }
    }

    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }

    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty("--wipe-origin", x + "px " + y + "px");
    root.style.setProperty("--wipe-radius", Math.ceil(radius) + "px");
    root.dataset.wipe = "theme";
    const finish = () => {
      if (version !== revision.current) return;
      delete root.dataset.wipe;
      running.current = null;
    };
    try {
      const transition = document.startViewTransition(apply);
      running.current = transition;
      transition.ready.catch(apply);
      transition.finished.then(finish, () => { apply(); finish(); });
    } catch {
      apply();
      finish();
    }
  }

  return (
    <button type="button" className="icon-button theme-toggle" aria-label="Dark theme"
      aria-pressed={dark} title={dark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={event => toggle(event.currentTarget)}>
      <span className="theme-symbol" aria-hidden="true"><Moon size={18}/><Sun size={18}/></span>
    </button>
  );
}
