import { siteData, type SkillsCategory } from "@/lib/data";
import TechIcon from "./TechIcon";

const CATEGORIES = Object.keys(siteData.skills) as SkillsCategory[];

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-border py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-xl mb-10 sm:mb-12 space-y-1.5">
          <h2 className="font-display font-bold text-section text-text">
            Tech Stack
          </h2>
          <p className="text-muted text-sm sm:text-base">
            Languages, frameworks, and tools I work with day to day.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-10 gap-y-10">
          {CATEGORIES.map((category) => (
            <div
              key={category}
              className="border-t border-border-strong pt-5 space-y-4"
            >
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-subtle">
                {category}
              </h3>

              <ul className="space-y-2.5">
                {siteData.skills[category].map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2.5 text-sm font-medium text-text/90"
                  >
                    <TechIcon name={skill} className="w-4 h-4 shrink-0" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
