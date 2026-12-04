"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { ProfileRole } from "../content/portfolio";

const motionPreference = () => window.matchMedia("(prefers-reduced-motion: reduce)");
function watchMotion(update: () => void) {
  const media = motionPreference();
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

const INTERVAL = 3500;
const ease = [.22, 1, .36, 1] as const;
const number = (n: number) => String(n).padStart(2, "0");

export function AboutReveal({children}: {children: ReactNode}) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, {once:true, amount:.1});
  return <div ref={ref} className={seen ? "about-seen" : undefined}>{children}</div>;
}

const layers = [
  {x:0, y:0, rotate:-5, scale:1, opacity:1},
  {x:10, y:7, rotate:6, scale:.955, opacity:.9},
  {x:18, y:15, rotate:13, scale:.91, opacity:.72},
];
const back = {x:16, y:14, rotate:12, scale:.86, opacity:0};
const fly = {x:"var(--throw)", y:-60, rotate:35, scale:.85, opacity:0};

export function RoleStack({roles}: {roles: ProfileRole[]}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, {amount:.35});
  const dealt = useInView(ref, {amount:.15, once:true});
  const reduce = useSyncExternalStore(watchMotion, () => motionPreference().matches, () => false);
  const [hidden, setHidden] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [{position, direction}, setTurn] = useState({position:0, direction:1});
  const count = roles.length;
  const wrap = (n:number) => ((n % count) + count) % count;
  const multiple = count > 1;

  useEffect(() => {
    const update = () => setHidden(document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  useEffect(() => {
    if (!multiple || !visible || hidden || paused || hover || reduce) return;
    const timer = window.setTimeout(() => {
      setAnnouncement("");
      setTurn(old => ({position:old.position + 1, direction:1}));
    }, INTERVAL);
    return () => window.clearTimeout(timer);
  }, [multiple, visible, hidden, paused, hover, reduce, position]);

  if (!count) return null;
  const current = roles[wrap(position)];
  function step(delta:number) {
    const index = wrap(position + delta);
    setTurn(old => ({position:old.position + delta, direction:delta}));
    setAnnouncement(`${index + 1} of ${count}. ${roles[index].title}, ${roles[index].context}`);
  }

  const cards = (
    <span className="role-pile" aria-hidden="true">
      <AnimatePresence custom={direction} initial={false}>
        {layers.slice(0,count).map((layer, depth) => {
          const index = wrap(position + depth);
          const item = roles[index];
          // Absolute positions keep adjacent layers mounted across the last-to-first wrap.
          return <motion.span className="role-card" key={position + depth}
            style={{zIndex:4-depth}}
            initial={reduce ? false : direction < 0 && !depth ? fly : back}
            animate={dealt || reduce ? layer : {...layer, x:0, y:0, rotate:0}}
            variants={{leave:(dir:number) => dir > 0 ? fly : back}}
            exit="leave" transition={reduce ? {duration:0} : {duration:.55,ease,opacity:{duration:.45}}}>
            <span className="role-label">Role <span>{number(index+1)} / {number(count)}</span></span>
            <span><strong>{item.title}</strong><span>{item.context}</span></span>
          </motion.span>;
        })}
      </AnimatePresence>
    </span>
  );
  const label = current.title + ", " + current.context;
  return (
    <div ref={ref} className="role-stack" role="group" aria-label="Aprilia's roles"
      onPointerEnter={e => { if (e.pointerType === "mouse") setHover(true); }}
      onPointerLeave={() => setHover(false)}
      onFocus={e => { if (e.target.matches(":focus-visible")) setPaused(true); }}
      onKeyDown={e => {
        if (!multiple || e.altKey || e.ctrlKey || e.metaKey) return;
        if ((e.key === "Enter" || e.key === " ") && e.target instanceof Element && !e.target.closest(".role-play")) setPaused(true);
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          setPaused(true);
          step(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
      {multiple ? <button type="button" className="role-front" aria-label={label + ". Show next role"} onClick={() => step(1)}>{cards}</button>
        : <div className="role-front">{cards}<span className="sr-only">{label}</span></div>}
      {multiple && <div className="role-controls">
        <button type="button" aria-label="Previous role" onClick={() => step(-1)}><ArrowLeft size={17}/></button>
        {!reduce && <button type="button" className="role-play" aria-label={paused ? "Resume role rotation" : "Pause role rotation"}
          onClick={() => { setPaused(!paused); if (paused) setHover(false); }}>
          {paused ? <Play size={15}/> : <Pause size={15}/>}
        </button>}
        <button type="button" aria-label="Next role" onClick={() => step(1)}><ArrowRight size={17}/></button>
      </div>}
      <span className="sr-only" role="status" aria-atomic="true">{announcement}</span>
    </div>
  );
}
