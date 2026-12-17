"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = ["home", "about", "skills", "experience", "education", "projects", "contact"];
const labels: Record<string, string> = { home: "Home", about: "About", skills: "Skills", experience: "Experience", education: "Education", projects: "Projects", contact: "Contact" };

export default function SiteNav() {
  const pathname = usePathname();
  const [active, setActive] = useState("home");
  const [expanded, setExpanded] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    if (pathname !== "/") return;
    const ratios = new Map<string, number>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0));
      const next = [...ratios.entries()].sort((a, b) => b[1] - a[1])[0];
      if (next && next[1] > 0) setActive(next[0]);
    }, { rootMargin: "-28% 0px -58% 0px", threshold: [0, .25, .5, .75, 1] });
    links.forEach((link) => { const section = document.getElementById(link); if (section) observer.observe(section); });
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const updateIndicator = () => {
      const item = itemRefs.current[active];
      const nav = navRef.current;
      if (!item || !nav) return;
      const itemRect = item.getBoundingClientRect();
      const navRect = nav.getBoundingClientRect();
      setIndicator({ left: itemRect.left - navRect.left, width: itemRect.width });
    };
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [active, expanded]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setExpanded(false); };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    const closeOnOutsideTap = (event: PointerEvent) => {
      if (expanded && headerRef.current && !headerRef.current.contains(event.target as Node)) setExpanded(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideTap);
    return () => document.removeEventListener("pointerdown", closeOnOutsideTap);
  }, [expanded]);

  const hrefFor = (link: string) => pathname === "/" ? `#${link}` : `/#${link}`;
  const handleSelect = (link: string) => { setActive(link); setExpanded(false); };

  return <header ref={headerRef} className={`site-nav ${expanded ? "is-expanded" : ""}`}>
    <div className="nav-pill">
      <div className="nav-header">
        <Link className="wordmark" href="/#home" aria-label="RCG home">RCG</Link>
        <button className="nav-current" type="button" aria-label={expanded ? "Close navigation" : "Open navigation"} aria-expanded={expanded} aria-controls="primary-navigation" onClick={() => setExpanded((value) => !value)}>{labels[active]}</button>
        <button className="menu-button" type="button" aria-label={expanded ? "Close navigation" : "Open navigation"} aria-expanded={expanded} aria-controls="primary-navigation" onClick={() => setExpanded((value) => !value)}>
          <svg className="menu-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            {expanded ? <><path d="M5 5l14 14" /><path d="M19 5L5 19" /></> : <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>}
          </svg>
        </button>
        <ThemeToggle />
      </div>
      <nav className="nav-links" id="primary-navigation" aria-label="Primary navigation" ref={navRef}>
        <span className="nav-indicator" aria-hidden="true" style={{ transform: `translateX(${indicator.left}px)`, width: `${indicator.width}px` }} />
        {links.map((link) => <Link ref={(element) => { itemRefs.current[link] = element; }} className={active === link ? "active" : ""} href={hrefFor(link)} key={link} onClick={() => handleSelect(link)}>{labels[link]}</Link>)}
      </nav>
    </div>
  </header>;
}
