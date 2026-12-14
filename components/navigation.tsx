"use client";
import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon, FileText } from "lucide-react";
import { content } from "@/data/content";
export function Navigation() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    document
      .querySelectorAll("main section[id], footer[id]")
      .forEach((s) => observer.observe(s));
    return () => {
      observer.disconnect();
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  }
  return (
    <header className="header">
      <div className="nav-wrap">
        <a href="#" className="brand" aria-label="Fatima Ahsan, home">
          <span className="monogram">
            {content.initials}
            <span>.</span>
          </span>
          <span className="brand-name">{content.name}</span>
        </a>
        <nav
          aria-label="Main navigation"
          id="main-navigation"
          className={open ? "nav open" : "nav"}
        >
          {content.nav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              aria-current={active === n.id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          {content.cvUrl && (
            <a
              href={content.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="header-cv"
            >
              <FileText size={16} aria-hidden="true" />
              Download CV
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          <button
            onClick={toggle}
            className="icon-button"
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            id="menu-toggle"
            className="icon-button menu-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}
