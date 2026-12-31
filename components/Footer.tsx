"use client";

import { useState } from "react";
import { siteData } from "@/lib/data";
import { ArrowUpRight, Check, Copy } from "@phosphor-icons/react";

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const year = new Date().getFullYear();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="bg-surface/40">
      <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-border">
          <div className="space-y-2 max-w-lg">
            <h2 className="font-display font-bold text-section text-text">
              Get in touch
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Feel free to reach out about roles, collaborations, or questions about my work.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? "Email copied" : `Copy ${siteData.email}`}
              className="inline-flex items-center gap-2 min-h-11 px-5 rounded-full bg-text text-bg text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>{copied ? "Copied email" : siteData.email}</span>
              {copied ? (
                <Check size={15} weight="bold" aria-hidden="true" />
              ) : (
                <Copy size={15} aria-hidden="true" />
              )}
            </button>

            <a
              href={siteData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-11 px-5 rounded-full border border-border hover:border-border-strong bg-surface hover:bg-surface-hover text-sm font-medium text-text transition-colors"
            >
              <span>Resume</span>
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-muted">
          <p suppressHydrationWarning>
            &copy; {year} {siteData.name}
          </p>

          <div className="flex items-center gap-5">
            <a
              href={siteData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-text transition-colors rounded-sm"
            >
              <span>GitHub</span>
              <ArrowUpRight size={13} className="opacity-70" aria-hidden="true" />
            </a>
            <a
              href={siteData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-text transition-colors rounded-sm"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={13} className="opacity-70" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${siteData.email}`}
              className="inline-flex items-center gap-1 hover:text-text transition-colors rounded-sm"
            >
              <span>Email</span>
              <ArrowUpRight size={13} className="opacity-70" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
