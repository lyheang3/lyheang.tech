import { familiarityLabel, skills } from "../content/portfolio.ts";
import { wrap } from "../lib/layout.ts";
import { Reveal } from "./Reveal.tsx";

const SEGMENTS = 8;

export function Skills() {
  return (
    <section className={`${wrap} pb-12 sm:pb-16`} aria-labelledby="skills-title">
      <Reveal>
        <h2 id="skills-title" className="font-serif text-2xl tracking-[-0.03em] text-ink">
          Skills
        </h2>
        <ul className="mt-6 border-t border-line">
          {skills.map((skill) => (
            <li key={skill.id} className="border-b border-line py-4 sm:py-3.5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[0.98rem] text-ink">{skill.label}</h3>
                <p className="shrink-0 text-xs tracking-wide text-faint">
                  {familiarityLabel[skill.familiarity]}
                </p>
              </div>
              {skill.detail ? <p className="mt-1 text-sm text-muted">{skill.detail}</p> : null}
              <div className="mt-3 grid grid-cols-8 gap-1" aria-hidden="true">
                {Array.from({ length: SEGMENTS }, (_, index) => (
                  <span
                    key={index}
                    className={`h-[5px] ${index < skill.segments ? "skill-on" : "bg-white/10"}`}
                  />
                ))}
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
