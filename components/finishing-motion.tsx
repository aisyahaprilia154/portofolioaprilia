"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function FinishingMotion() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const {scrollY, scrollYProgress} = useScroll();
  const progress = useSpring(scrollYProgress, {stiffness:220, damping:35});
  const [showTop, setShowTop] = useState(false);
  useMotionValueEvent(scrollY, "change", value => setShowTop(value > 1000));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("finish-seen");
        observer.unobserve(entry.target);
      });
    }, {threshold:.08, rootMargin:"0px 0px -20px 0px"});
    document.querySelectorAll(
      ".section-heading, .role-path, .credential, .archive-intro, .technical-row, .digital-card, .contact-finale h2, .contact-finale-bottom"
    ).forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  return <>
    <motion.div className="reading-progress" aria-hidden="true" style={{scaleX:reduce ? scrollYProgress : progress}}/>
    <AnimatePresence>
      {showTop && <motion.a href="#main" className="return-top" aria-label="Back to top"
        initial={reduce ? false : {opacity:0,y:12}} animate={{opacity:1,y:0}}
        exit={{opacity:0}} transition={{duration:reduce ? 0 : .22}}>
        <ArrowUp size={19} aria-hidden="true"/>
      </motion.a>}
    </AnimatePresence>
  </>;
}
