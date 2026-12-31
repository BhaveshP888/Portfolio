"use client";

import { useState } from "react";
import { siteData } from "@/lib/data";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  GithubLogo,
  LinkedinLogo,
} from "@phosphor-icons/react";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="hero" className="border-b border-border">
      <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8 lg:px-12 pt-16 pb-16 sm:pt-24 sm:pb-24 lg:pt-28 lg:pb-28">
        <div className="max-w-3xl space-y-6 sm:space-y-7">
          {siteData.availableForWork && (
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-muted">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span>{siteData.availabilityLabel}</span>
            </div>
          )}

          <div className="space-y-3">
            <h1 className="font-display font-bold text-text text-hero">
              {siteData.name}
            </h1>
            <p className="font-display text-xl sm:text-2xl text-muted font-medium tracking-tight">
              {siteData.role}
            </p>
          </div>

          <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[58ch]">
            {siteData.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="inline-flex items-center rounded-full bg-text text-bg p-1 pl-5 shadow-xs">
              <a
                href={`mailto:${siteData.email}`}
                className="text-sm font-semibold tracking-tight pr-2.5 py-1.5 rounded-sm hover:opacity-85 transition-opacity"
              >
                Email me
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copied ? "Email copied to clipboard" : "Copy email address"}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-bg/14 hover:bg-bg/24 text-bg transition-colors cursor-pointer"
              >
                {copied ? (
                  <Check size={14} weight="bold" aria-hidden="true" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
              </button>
            </div>

            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 min-h-10 px-5 rounded-full border border-border hover:border-border-strong bg-surface hover:bg-surface-hover text-sm font-medium text-text transition-colors"
            >
              <span>Projects</span>
              <ArrowDown size={14} aria-hidden="true" />
            </a>

            <div className="flex items-center gap-2">
              <a
                href={siteData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-border hover:border-border-strong bg-surface/60 hover:bg-surface text-muted hover:text-text transition-colors"
              >
                <GithubLogo size={18} aria-hidden="true" />
              </a>
              <a
                href={siteData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-border hover:border-border-strong bg-surface/60 hover:bg-surface text-muted hover:text-text transition-colors"
              >
                <LinkedinLogo size={18} aria-hidden="true" />
              </a>
              <a
                href={siteData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:hidden inline-flex items-center gap-1 min-h-10 px-4 rounded-full border border-border hover:border-border-strong bg-surface/60 text-sm font-medium text-text"
              >
                <span>Resume</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          <span className="sr-only" aria-live="polite">
            {copied ? "Email address copied to clipboard." : ""}
          </span>
        </div>
      </div>
    </section>
  );
}
