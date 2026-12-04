"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "../content/portfolio";
import { ProjectArt, ProjectLinks } from "./project";

const number = (n: number) => String(n).padStart(2, "0");
const ease = [0.22, 1, 0.36, 1] as const;

// Decorative contour lines, independent of the project's actual geographic data.
function MapCover({ title }: { title: string }) {
  return (
    <div className="map-cover" aria-hidden="true">
      <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" fill="none">
        {Array.from({ length: 42 }, (_, i) => (
          <path key={i} transform={`translate(${i * 14 - 180} ${i * 3})`}
            d="M460 -260C170 -55 655 -70 421 64S268 308 505 264S489 509 210 549"
            stroke="currentColor" strokeWidth={i % 6 ? 1 : 2.6}/>
        ))}
      </svg>
      <strong>{title}</strong>
      <small>Illustrated cover</small>
    </div>
  );
}

export function Gallery({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const offset = useSpring(0, { stiffness: 410, damping: 34 });
  const moved = useRef(false);
  const count = projects.length;
  if (!count) return null;
  const project = projects[index];
  const wrap = (n: number) => (n + count) % count;
  const step = (delta: number) => setIndex(current => wrap(current + delta));
  const sides = count > 2 ? [-1, 1] : count > 1 ? [1] : [];

  return (
    <div className="gallery" role="region" aria-roledescription="karusel" aria-label="Selected work"
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          step(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
      <motion.div className="deck" onPointerDownCapture={() => { moved.current = false; }}
        onPan={(_, info) => {
          if (Math.abs(info.offset.x) > 8) moved.current = true;
          if (!reduce && count > 1) offset.set(Math.max(-85, Math.min(85, info.offset.x * .6)));
        }}
        onPanEnd={(_, info) => {
          offset.set(0);
          const { x, y } = info.offset;
          if (Math.abs(x) > Math.abs(y) && (Math.abs(x) > 45 || (Math.abs(x) > 18 && Math.abs(info.velocity.x) > 420))) {
            step(x < 0 ? 1 : -1);
          }
        }}>
        {projects.map((item, i) => {
          const side = sides.find(direction => wrap(index + direction) === i) ?? 0;
          const active = index === i;
          return (
            <motion.div key={item.id} className="deck-card" aria-hidden={!active}
              initial={false} style={{zIndex: active ? 3 : side ? 2 : 1}}
              animate={{ x: side * 39 + "%", y: active ? "0%" : "2%", rotate: side * 5,
                scale: active ? 1 : side ? .82 : .7, opacity: active ? 1 : side ? .86 : 0 }}
              transition={{duration: reduce ? 0 : .62, ease}}>
              <motion.div className="deck-print" style={{ x: active && !reduce ? offset : 0 }}>
                {item.id === "webgis-sinergi" && !item.image ? <MapCover title={item.title}/> : <ProjectArt project={item}/>}
              </motion.div>
            </motion.div>
          );
        })}
        {sides.map(side => (
          <button key={side} type="button" className={side < 0 ? "deck-edge left" : "deck-edge right"}
            aria-label={"Show " + projects[wrap(index + side)].title}
            onClick={event => { if (!event.detail || !moved.current) step(side); }}/>
        ))}
      </motion.div>

      <div className="deck-info">
        <div className="deck-controls">
          <span className="deck-index" aria-hidden="true">{number(index + 1)} <i>/</i> {number(count)}</span>
          {count > 1 && <>
            <button type="button" aria-label="Previous project" onClick={() => step(-1)}><ArrowLeft size={21}/></button>
            <button type="button" aria-label="Next project" onClick={() => step(1)}><ArrowRight size={21}/></button>
          </>}
        </div>
        <div className="deck-live" aria-live="polite" aria-atomic="true">
          <motion.div key={project.id} className="deck-caption"
            initial={reduce ? false : {opacity:.45, y:10}} animate={{opacity:1, y:0}}
            transition={{duration:reduce ? 0 : .4, ease}}>
            <div>
              <span className="sr-only">Projects {index + 1} of {count}. </span>
              <span className="eyebrow">{project.kind === "technical" ? "Technical projects" : project.kind === "learning" ? "Learning milestone" : "Digital work"}</span>
              <h3>{project.title}</h3>
            </div>
            <div className="deck-story">
              <p>{project.description}</p>
              <div className="deck-links">
                <Link href={project.target ?? "#pengalaman"}>Project details <ArrowUpRight size={16} aria-hidden="true"/></Link>
                <ProjectLinks project={project}/>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
