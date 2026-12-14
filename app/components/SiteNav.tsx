"use client";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const links = ["about", "skills", "experience", "education", "projects", "contact"];
export default function SiteNav() {
  const [open, setOpen] = useState(false);
  return <header className="site-nav"><div className="nav-inner"><Link className="wordmark" href="/#home">RCG / 26</Link><button className="menu-button" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X size={22}/> : <Menu size={22}/>}</button><nav className={`nav-links ${open ? "open" : ""}`}>{links.map((link) => <Link href={`/#${link}`} key={link} onClick={() => setOpen(false)}>{link}</Link>)}<Link className="nav-cta" href="/#contact" onClick={() => setOpen(false)}>Let&apos;s talk</Link></nav></div></header>;
}
