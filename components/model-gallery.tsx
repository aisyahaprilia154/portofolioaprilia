"use client";

import { SkeletonImage } from "./skeleton-image";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, X } from "lucide-react";
import { modelGallery } from "../content/portfolio";

const filters = ["All photographs", "After dusk", "Golden light"];
const number = (n: number) => String(n).padStart(2, "0");

export function ModelGallery() {
  const [filter, setFilter] = useState(filters[0]);
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();
  const photographs = modelGallery.filter(photo => filter === filters[0] || photo.series === filter);
  const shown = expanded ? photographs : photographs.slice(0, 8);
  const current = photographs[active];
  const move = (delta: number) => setActive(old => (old + delta + photographs.length) % photographs.length);

  return (
    <section id="creative-work" className="muse-section" aria-labelledby="creative-heading">
      <div className="muse-inner">
        <header className="muse-heading">
          <div>
            <p className="about-label">A different side of Aprilia</p>
            <h2 id="creative-heading">Model <em>&amp; muse.</em></h2>
          </div>
          <div className="muse-intro">
            <p>Portraits, personal style, and the moments in between.</p>
            <a href="#kontak">Creative enquiries <ArrowUpRight size={17}/></a>
          </div>
        </header>
        <div className="muse-navigation">
          <div role="group" aria-label="Filter portrait series">
            {filters.map(item => <button type="button" key={item} aria-pressed={filter === item}
              onClick={() => {setFilter(item); setExpanded(false); setActive(0);}}>{item}</button>)}
          </div>
          <span className="muse-total" aria-live="polite">{number(photographs.length)} photographs</span>
        </div>
        <div className="muse-grid" key={filter}>
          {shown.map((photo, i) => (
            <motion.figure key={photo.id} initial={reduce ? false : {opacity:.7, y:14}}
              whileInView={{opacity:1,y:0}} viewport={{once:true, amount:.08}}
              transition={{duration:reduce ? 0 : .55,ease:[.22,1,.36,1]}}>
              <button className="muse-image" aria-label={"Open portrait " + (i+1) + " · " + photo.series}
                onClick={() => {setActive(i); dialog.current?.showModal();}}>
                <Image src={photo.src} alt={photo.alt} width={854} height={1280}
                  className="skeleton-image" onLoad={event => {event.currentTarget.dataset.imageState="ready";}} onError={event => {event.currentTarget.dataset.imageState="error";}} sizes="(max-width: 600px) 46vw, (max-width: 960px) 45vw, 550px"/>
                <span className="muse-open"><Plus size={22}/></span>
              </button>
              <figcaption><span>{photo.series}</span><span>{number(i+1)}</span></figcaption>
            </motion.figure>
          ))}
        </div>
        {photographs.length > 8 && <div className="muse-more">
          <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? "Show selected photographs" : "View all " + number(photographs.length) + " photographs"}
            <Plus size={17} style={{rotate:expanded?"45deg":"0deg"}}/>
          </button>
        </div>}
        <div className="muse-closing"><p>Beauty &amp; fashion · Modelling &amp; muse collaborations</p><a href="#kontak">Let's create something <ArrowUpRight size={16}/></a></div>
      </div>
      <dialog className="muse-viewer" ref={dialog} aria-label="Model and muse photo viewer"
        onClick={e => {if(e.target === e.currentTarget)dialog.current?.close();}}
        onKeyDown={e => {
          if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();move(e.key==="ArrowRight"?1:-1);}
        }}>
        <div className="muse-viewer-top"><span>APRILIA / MODEL &amp; MUSE</span><button type="button" autoFocus aria-label="Close portrait viewer" onClick={() => dialog.current?.close()}><X size={23}/></button></div>
        <motion.div className="muse-viewer-image" onPanEnd={(_,info) => {
          if(Math.abs(info.offset.x)>45&&Math.abs(info.offset.x)>Math.abs(info.offset.y))move(info.offset.x<0?1:-1);
        }}>
          <SkeletonImage src={current.src} alt={current.alt} draggable={false}/>
        </motion.div>
        <div className="muse-viewer-bottom">
          <span>{current.series}</span>
          <div><button type="button" aria-label="Previous portrait" onClick={()=>move(-1)}><ArrowLeft size={20}/></button>
            <span role="status" aria-atomic="true">{number(active+1)} / {number(photographs.length)}</span>
            <button type="button" aria-label="Next portrait" onClick={()=>move(1)}><ArrowRight size={20}/></button></div>
        </div>
      </dialog>
    </section>
  );
}
