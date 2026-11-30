import { profile } from "../content/portfolio.ts";
import { wrap } from "../lib/layout.ts";

export function Hero() {
  return (
    <section className={`${wrap} pb-12 pt-16 sm:pb-16 sm:pt-24`}>
      <h1 className="font-serif text-[clamp(3.15rem,8vw,5.35rem)] font-medium leading-[0.92] tracking-[-0.04em] text-ink">
        {profile.fullName}
      </h1>
      <p className="mt-5 font-serif text-[1.35rem] italic leading-snug text-muted sm:text-[1.65rem]">
        {profile.role}
      </p>
      <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-white/85">
        {profile.statement}
      </p>
      <p className="mt-8 text-sm tracking-wide text-faint">
        {profile.location}
        <span aria-hidden="true"> · </span>
        {profile.school}
      </p>
    </section>
  );
}
