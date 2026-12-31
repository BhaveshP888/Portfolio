"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { siteData } from "@/lib/data";
import {
  ArrowUpRight,
  List,
  Moon,
  Sun,
  X,
} from "@phosphor-icons/react";

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export default function Navbar() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const isDark = mounted ? resolvedTheme !== "light" : true;

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? "bg-bg/88 backdrop-blur-md border-b border-border"
          : "bg-bg/0 border-b border-transparent"
      }`}
    >
      <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 text-text font-display font-bold tracking-tight text-base sm:text-[17px] whitespace-nowrap rounded-sm"
        >
          <span
            className="inline-flex h-2.5 w-2.5 rounded-full bg-accent shrink-0"
            aria-hidden="true"
          />
          <span>{siteData.name}</span>
        </a>

        {/* Primary desktop navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted hover:text-text transition-colors rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href={siteData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 min-h-9 px-3.5 rounded-full border border-border hover:border-border-strong bg-surface/80 hover:bg-surface text-xs font-semibold text-text transition-colors"
          >
            <span>Resume</span>
            <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border hover:border-border-strong bg-surface/80 hover:bg-surface text-muted hover:text-text transition-colors cursor-pointer"
          >
            {isDark ? (
              <Sun size={16} weight="bold" aria-hidden="true" />
            ) : (
              <Moon size={16} weight="bold" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-border hover:border-border-strong bg-surface/80 hover:bg-surface text-text transition-colors cursor-pointer"
          >
            {menuOpen ? (
              <X size={17} weight="bold" aria-hidden="true" />
            ) : (
              <List size={17} weight="bold" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="md:hidden border-t border-border bg-bg/98 backdrop-blur-md"
        >
          <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between py-2.5 px-2 rounded-lg text-base font-medium text-text hover:bg-surface transition-colors"
              >
                <span>{link.label}</span>
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-border flex items-center gap-3">
              <a
                href={siteData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 min-h-10 px-4 rounded-full bg-text text-bg text-sm font-semibold flex-1"
              >
                <span>Resume</span>
                <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
              </a>
              <a
                href={siteData.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 min-h-10 px-4 rounded-full border border-border bg-surface text-text text-sm font-medium flex-1"
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
