"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { person } from "@/lib/site";
import { ArrowUpRight } from "./Icons";

const links = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Research", href: "/#research" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link
          href="/"
          className="wordmark"
          aria-label={`${person.name} home`}
          onClick={() => setOpen(false)}
        >
          <span className="mark">{person.initials}</span>
          <span className="wordmark-name">{person.name}</span>
        </Link>
        <nav
          id="primary-navigation"
          className={`nav ${open ? "nav-open" : ""}`}
          aria-label="Primary navigation"
        >
          {links.map((link) => (
            <Link href={link.href} key={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <a
            className="nav-contact"
            href={`mailto:${person.email}`}
            onClick={() => setOpen(false)}
          >
            Contact <ArrowUpRight />
          </a>
        </nav>
        <button
          ref={menuButtonRef}
          className="menu-button"
          type="button"
          aria-controls="primary-navigation"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((isOpen) => !isOpen)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
