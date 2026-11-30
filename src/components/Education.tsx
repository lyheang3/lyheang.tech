import { ArrowUpRight } from "lucide-react";
import { certifications, educationList } from "../content/portfolio.ts";
import { wrap } from "../lib/layout.ts";
import { OutLink } from "./OutLink.tsx";
import { Reveal } from "./Reveal.tsx";

export function Education() {
  return (
    <section className={`${wrap} pb-12 sm:pb-16`} aria-labelledby="education-title">
      <Reveal>
        <div className="flex items-baseline justify-between">
          <h2 id="education-title" className="font-serif text-2xl tracking-[-0.03em] text-ink">
            Education &amp; Credentials
          </h2>
          <span className="text-xs tracking-wider uppercase text-faint">Academic Background</span>
        </div>

        {/* Education Timeline */}
        <div className="mt-6 border-t border-line">
          <ul className="divide-y divide-line">
            {educationList.map((item) => (
              <li key={item.id} className="py-4 sm:py-5">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="text-[1.05rem] font-medium text-ink">
                      {item.school}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{item.degree}</p>
                    {item.detail ? <p className="mt-1 text-xs text-faint">{item.detail}</p> : null}
                  </div>
                  <span className="shrink-0 text-sm text-faint">{item.period}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Licenses & Certifications */}
        <div className="mt-10 pt-6 border-t border-line">
          <h3 className="font-serif text-xl tracking-[-0.02em] text-ink mb-4">
            Licenses &amp; Certifications
          </h3>
          <ul className="divide-y divide-line">
            {certifications.map((cert) => (
              <li key={cert.id} className="py-3.5 sm:py-4">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <div>
                    <h4 className="text-[0.98rem] font-medium text-ink">{cert.title}</h4>
                    <p className="mt-0.5 text-sm text-muted">{cert.issuer}</p>
                    {cert.credentialId ? (
                      <p className="mt-1 text-xs text-faint">Credential ID: {cert.credentialId}</p>
                    ) : null}
                    {cert.href ? (
                      <OutLink
                        href={cert.href}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-ink underline decoration-white/30 underline-offset-4 transition hover:decoration-white hover:text-white"
                      >
                        Show credential
                        <ArrowUpRight className="size-3" strokeWidth={1.75} aria-hidden="true" />
                      </OutLink>
                    ) : null}
                  </div>
                  <span className="shrink-0 text-xs text-faint">{cert.issued}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
