import { ArrowUpRight } from "lucide-react";
import { useId, useState } from "react";
import { projects } from "../content/portfolio.ts";
import { wrap } from "../lib/layout.ts";
import { OutLink } from "./OutLink.tsx";
import { Reveal } from "./Reveal.tsx";

export function Projects() {
  const [openId, setOpenId] = useState<string | null>(projects[0]?.id ?? null);
  const baseId = useId();

  return (
    <section className={`${wrap} pb-12 sm:pb-16`} aria-labelledby="work-title">
      <Reveal>
        <div className="flex items-baseline justify-between">
          <h2 id="work-title" className="font-serif text-2xl tracking-[-0.03em] text-ink">
            Selected work &amp; Experience
          </h2>
          <span className="text-xs tracking-wider uppercase text-faint">Software &amp; Projects</span>
        </div>
        <div className="mt-6 border-t border-line">
          {projects.map((project) => {
            const open = openId === project.id;
            const panelId = `${baseId}-${project.id}`;
            return (
              <article key={project.id} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    className="grid min-h-[4.75rem] w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 py-3.5 text-left transition-colors duration-300 hover:bg-surface/50 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto_1.25rem] sm:gap-x-6 sm:px-2 rounded-sm"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenId(open ? null : project.id)}
                  >
                    <span className="text-[1.02rem] font-medium tracking-[-0.015em] text-ink sm:text-[1.08rem]">
                      {project.title}
                    </span>
                    <span className="col-start-1 row-start-2 text-sm text-muted sm:col-start-2 sm:row-start-1">
                      {project.role}
                    </span>
                    <span className="hidden text-sm text-faint sm:block text-right">{project.year}</span>
                    <ArrowUpRight
                      className={`size-4 justify-self-end text-white/55 transition duration-300 ${open ? "rotate-90 text-white" : ""}`}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="col-start-2 row-start-2 justify-self-end text-xs tracking-wide text-faint sm:hidden">
                      {project.year}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-label={project.title}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <div className="max-w-2xl pb-5 pl-0 pr-2 sm:px-2">
                      <p className="text-sm leading-relaxed text-muted">{project.summary}</p>
                      {project.href ? (
                        <OutLink
                          href={project.href}
                          className="mt-3 inline-flex items-center gap-1.5 text-sm text-ink underline decoration-white/25 underline-offset-4 transition hover:decoration-white hover:text-white"
                        >
                          Visit site
                          <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                        </OutLink>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
