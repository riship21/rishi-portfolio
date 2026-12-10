"use client";

import Link from "next/link";
import { useState } from "react";
import { person } from "@/lib/site";
import { ArrowUpRight } from "./Icons";

const links=[
  {label:"Work",href:"/#work"},
  {label:"About",href:"/#about"},
  {label:"Experience",href:"/#experience"},
  {label:"Research",href:"/#research"},
];

export default function Header() {
  const [open,setOpen]=useState(false);
  return <header className="site-header">
    <div className="shell header-inner">
      <Link href="/" className="wordmark" aria-label="Rishi Patel — Home" onClick={()=>setOpen(false)}>
        <span className="mark">rp</span>
        <span className="wordmark-name">Rishi Patel</span>
      </Link>
      <nav className={`nav ${open?"nav-open":""}`} aria-label="Primary navigation">
        {links.map(l=><Link href={l.href} key={l.href} onClick={()=>setOpen(false)}>{l.label}</Link>)}
        <a className="nav-contact" href={`mailto:${person.email}`} onClick={()=>setOpen(false)}>Contact <ArrowUpRight/></a>
      </nav>
      <button className="menu-button" aria-expanded={open} aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(!open)}>
        <span/><span/>
      </button>
    </div>
  </header>;
}
