"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { siteData, type Project } from "@/lib/data";
import {
  ArrowRight,
  ArrowUpRight,
  CornersOut,
  GithubLogo,
  Lock,
  X,
} from "@phosphor-icons/react";
import TechIcon from "./TechIcon";

function ProjectMedia({
  project,
  onExpand,
}: {
  project: Project;
  onExpand: (project: Project) => void;
}) {
  if (project.image) {
    return (
      <div className="group/frame rounded-2xl border border-border bg-surface overflow-hidden shadow-[var(--shadow-frame)]">
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-border bg-surface-raised">
          <div className="flex items-center gap-2 min-w-0">
            <Lock size={12} weight="bold" className="text-accent shrink-0" aria-hidden="true" />
            <span className="font-mono text-[11px] text-muted truncate">
              {project.displayUrl ?? project.title.toLowerCase()}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onExpand(project)}
            aria-label={`Inspect ${project.title} screenshot full size`}
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted hover:text-text transition-colors shrink-0 cursor-pointer rounded-sm"
          >
            <span className="hidden sm:inline">Expand</span>
            <CornersOut size={13} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onExpand(project)}
          aria-label={`Open full preview of ${project.title}`}
          className="block w-full bg-[#080a09] cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-accent focus-visible:-outline-offset-2"
        >
          <Image
            src={project.image}
            alt={project.imageAlt ?? `${project.title} application preview`}
            width={project.imageWidth ?? 1920}
            height={project.imageHeight ?? 1080}
            sizes="(max-width: 1024px) 100vw, 640px"
            className="w-full h-auto block transition-transform duration-500 ease-out group-hover/frame:scale-[1.015]"
            suppressHydrationWarning
          />
        </button>
      </div>
    );
  }

  if (project.pipeline && project.pipeline.length > 0) {
    return (
      <div className="rounded-2xl border border-border bg-surface overflow-hidden shadow-[var(--shadow-elevated)]">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-surface-raised">
          <span className="font-mono text-[11px] text-muted">
            Request flow
          </span>
          <span className="font-mono text-[11px] text-subtle">
            Redis · BullMQ · PostgreSQL
          </span>
        </div>

        <div className="p-5 sm:p-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {project.pipeline.map((step, idx) => (
              <div
                key={step.title}
                className="rounded-xl border border-border bg-surface-raised p-4 flex flex-col gap-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-accent tabular-nums">
                    {idx + 1}.
                  </span>
                  {idx < project.pipeline!.length - 1 && (
                    <ArrowRight
                      size={13}
                      className="text-subtle shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="font-display font-semibold text-sm sm:text-[15px] text-text">
                  {step.title}
                </p>
                <p className="text-xs text-muted">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default function Projects() {
  const [lightboxProject, setLightboxProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (lightboxProject) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [lightboxProject]);

  const handleCloseLightbox = () => {
    setLightboxProject(null);
  };

  return (
    <section
      id="projects"
      className="border-b border-border py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 sm:pb-12 border-b border-border">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="font-display font-bold text-section text-text">
              Projects
            </h2>
            <p className="text-muted text-sm sm:text-base">
              A few things I&apos;ve built and shipped recently.
            </p>
          </div>
          <a
            href={siteData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-text transition-colors shrink-0 rounded-sm"
          >
            <span>GitHub</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div className="divide-y divide-border">
          {siteData.projects.map((project, index) => {
            const isReversed = index % 2 === 1;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <ProjectMedia
                    project={project}
                    onExpand={setLightboxProject}
                  />
                </div>

                <div
                  className={`lg:col-span-5 flex flex-col gap-5 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-subtle">
                      {project.category}
                    </p>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-text tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] font-medium text-text/90 leading-snug">
                      {project.tagline}
                    </p>
                  </div>

                  <p className="text-sm sm:text-[15px] text-muted leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-10 px-4.5 rounded-full bg-text text-bg text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-all"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-10 px-4 rounded-full border border-border hover:border-border-strong bg-surface hover:bg-surface-hover text-sm font-medium text-text active:scale-[0.98] transition-all"
                      >
                        <GithubLogo size={16} aria-hidden="true" />
                        <span>Source</span>
                        <ArrowUpRight size={13} className="text-subtle" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <ul
                    aria-label={`${project.title} technology stack`}
                    className="flex flex-wrap gap-1.5 pt-4 border-t border-border"
                  >
                    {project.tech.map((tech) => (
                      <li
                        key={tech}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-border bg-surface text-xs text-muted"
                      >
                        <TechIcon name={tech} className="w-3.5 h-3.5 shrink-0" />
                        <span className="font-medium text-text/85">{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={
          lightboxProject
            ? `${lightboxProject.title} full screenshot preview`
            : "Screenshot preview"
        }
        onClose={handleCloseLightbox}
        onClick={(event) => {
          if (event.target === dialogRef.current) handleCloseLightbox();
        }}
      >
        {lightboxProject && lightboxProject.image && (
          <div className="rounded-2xl border border-white/15 bg-[#0b0b0e] overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 border-b border-white/10 text-[#f5f5f4]">
              <div className="min-w-0">
                <p className="font-display font-semibold text-sm truncate">
                  {lightboxProject.title}
                </p>
                {lightboxProject.displayUrl && (
                  <p className="font-mono text-[11px] text-[#a6a6b0] truncate">
                    {lightboxProject.displayUrl}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={handleCloseLightbox}
                aria-label="Close preview"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/15 hover:bg-white/10 text-[#f5f5f4] transition-colors shrink-0 cursor-pointer"
              >
                <X size={16} weight="bold" aria-hidden="true" />
              </button>
            </div>
            <Image
              src={lightboxProject.image}
              alt={
                lightboxProject.imageAlt ??
                `${lightboxProject.title} full preview`
              }
              width={lightboxProject.imageWidth ?? 1920}
              height={lightboxProject.imageHeight ?? 1080}
              className="w-full h-auto max-h-[80dvh] object-contain block bg-[#080a09]"
            />
          </div>
        )}
      </dialog>
    </section>
  );
}
