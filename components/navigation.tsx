"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import { ThemeToggle } from "./theme-toggle";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { portfolio } from "../content/portfolio";

const homeLinks = [
  { href: "/#proyek", label: "Projects" },
  { href: "/#kemampuan", label: "Expertise" },
  { href: "/#tentang", label: "About" },
  ...(portfolio.experience.length ? [{ href: "/#pengalaman", label: "Experience" }] : []),
  ...(portfolio.training.length ? [{ href: "/#pelatihan", label: "Training" }] : []),
  { href: "/#creative-work", label: "Creative" },
];

export function Navigation() {
  const x = useSpring(0, { stiffness: 360, damping: 30 });
  const y = useSpring(0, { stiffness: 360, damping: 30 });
  function resetContact() { x.set(0); y.set(0); }
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState("");
  const reduce = useReducedMotion();
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const update = () => {
      setCompact(previous => window.scrollY > (previous ? 40 : 55));
      const current = sections.filter(el => el.getBoundingClientRect().top <= 135).pop();
      setActive(current?.id === "panggung" ? "#pengalaman" : current ? "#" + current.id : "");
    };
    update();
    window.addEventListener("scroll", update, {passive:true});
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  const links = homeLinks;

  return (
    <header className="nav-wrap" data-section={active} data-compact={compact} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <nav aria-label="Main navigation" className="nav-bar" onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          document.getElementById("menu-toggle")?.focus();
        }
      }}>
        <Link href="/" className="wordmark" aria-label={portfolio.nickname + ", home"} onClick={() => setOpen(false)}>
          {portfolio.nickname}
        </Link>
        <div className="nav-links">
          {links.map(({ href, label }) => <Link key={href} href={href} aria-current={active && href.endsWith(active) ? "location" : undefined}>
            {label}
            {active && href.endsWith(active) && <motion.span className="nav-mark" layoutId="nav-mark" transition={{duration: reduce ? 0 : .28}} />}
          </Link>)}
        </div>
        <div className="nav-actions">
          <ThemeToggle />
          <Link className="button button-small nav-contact" href="/#kontak" onClick={() => setOpen(false)}
            onPointerLeave={resetContact} onBlur={resetContact}
            onPointerMove={event => {
              if (reduce || event.pointerType === "touch" || !matchMedia("(hover:hover) and (pointer:fine)").matches) return;
              const box = event.currentTarget.getBoundingClientRect();
              const dx = event.clientX - box.left - box.width / 2;
              const dy = event.clientY - box.top - box.height / 2;
              const scale = 4 / Math.max(48, Math.hypot(dx, dy));
              x.set(dx * scale);
              y.set(dy * scale);
            }}>
            <motion.span style={{x: reduce ? 0 : x, y: reduce ? 0 : y}}>Contact</motion.span>
          </Link>
          <button type="button" id="menu-toggle" className="icon-button menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-controls="mobile-menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <div id="mobile-menu" className="mobile-menu" data-open={open} inert={!open}>
          {[...links, { href: "/#kontak", label: "Contact" }].map(({ href, label }, index) => (
            <Link key={href} href={href} aria-current={active && href.endsWith(active) ? "location" : undefined} style={{animationDelay: index * 32 + "ms"}} onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
