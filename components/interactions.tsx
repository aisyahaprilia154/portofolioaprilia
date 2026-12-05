"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MessageCircle, Pause, Play } from "lucide-react";
import { portfolio } from "../content/portfolio";

export function HeroScene({ title, portrait, children }: { title: string; portrait: React.ReactNode; children: React.ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 68]);
  const opacity = useTransform(scrollYProgress, [0, .42], [1, 0]);

  useEffect(() => {
    const root = frame.current!;
    const track = root.querySelector<HTMLElement>(".name-track")!;
    const measure = () => {
      if (track.offsetWidth) root.style.setProperty("--lap", (4 * track.offsetWidth / window.innerWidth) + "s");
    };
    const size = new ResizeObserver(measure);
    size.observe(track);
    size.observe(root);
    const view = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    view.observe(root);
    return () => { size.disconnect(); view.disconnect(); };
  }, []);

  const still = paused || reduce;
  return (
    <div ref={frame} className="hero-frame" data-paused={paused || !visible}>
      <div className="hero-orbits" aria-hidden="true" />
      <motion.div className="hero-type" aria-hidden="true" style={{ y: still ? 0 : textY }}>
        {Array.from({length: 6}, (_, i) => (
          <div className="name-row" key={i}>
            <div className="name-track"><span>{title}</span><span>{title}</span></div>
          </div>
        ))}
      </motion.div>
      <motion.div className="hero-portrait" style={{ y: still ? 0 : portraitY }}>{portrait}</motion.div>
      <motion.div className="hero-intro" style={{opacity: still ? 1 : opacity}}>{children}</motion.div>
      <a className="scroll-cue" href="#proyek"><span />Scroll down</a>
      <button className="motion-switch" type="button" aria-label={paused ? "Resume animation" : "Pause animation"} title={paused ? "Resume animation" : "Pause animation"} onClick={() => setPaused(!paused)}>
        {paused ? <Play size={14}/> : <Pause size={14}/>}
      </button>
    </div>
  );
}

export function ContactAction() {
  const [feedback, setFeedback] = useState("");
  const instagram = portfolio.social.find(link => link.label === "Instagram");
  if (!instagram) return null;
  return <div className="contact-actions"><a className="button contact-button" href={instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Send a message on Instagram @aaprilia.c">
    <MessageCircle size={18} aria-hidden="true"/> Send a message
  </a>
    <button type="button" className="contact-copy" onClick={async () => {
      try { await navigator.clipboard.writeText("@aaprilia.c"); setFeedback("Instagram username copied."); }
      catch { setFeedback("Find me on Instagram at @aaprilia.c."); }
    }}>Copy @aaprilia.c</button>
    <p className="contact-feedback" role="status" aria-live="polite">{feedback || "Let's connect on Instagram."}</p>
  </div>;
}
