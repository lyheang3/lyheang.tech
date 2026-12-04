import { ArrowUpRight, ContactRound, Globe, Send } from "lucide-react";
import { profile } from "../content/portfolio.ts";
import { GridField } from "./GridField.tsx";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons.tsx";
import { OutLink } from "./OutLink.tsx";

const email = "lyheangmax@gmail.com";

const links = [
  { label: "GitHub", detail: "@lyheang3", href: "https://github.com/lyheang3", Icon: GitHubIcon },
  { label: "LinkedIn", detail: "@lyheang", href: "https://www.linkedin.com/in/lyheang/", Icon: LinkedInIcon },
  { label: "Telegram", detail: "@lyheangleng", href: "https://t.me/lyheangleng", Icon: Send },
  { label: "Personal portfolio", detail: "lyheang.tech", href: "https://lyheang.tech", Icon: Globe },
  { label: "Email", detail: email, href: `mailto:${email}`, Icon: MailIcon },
];

export function LinksPage() {
  return (
    <>
      <GridField />
      <main className="relative z-10 grid min-h-svh place-items-center px-3 py-6 sm:px-6 sm:py-12">
        <article className="w-full max-w-md rounded-3xl border border-line bg-bg/90 p-4 sm:p-6">
          <header className="pb-4 text-center sm:pb-5">
            <div
              aria-hidden="true"
              className="mx-auto grid size-[4.75rem] place-items-center rounded-full border border-line bg-surface font-serif text-3xl font-medium leading-none tracking-tight"
            >
              <span className="translate-y-0.5">LL.</span>
            </div>
            <h1 className="mt-4 font-serif text-[clamp(2.5rem,8vw,3.25rem)] font-medium leading-none tracking-[-0.04em]">
              {profile.fullName}
            </h1>
            <p className="mt-2 text-sm/6 text-muted sm:text-base/6">
              Software Engineering Student
              <br />
              Developer · Builder · Cambodia
            </p>
          </header>

          <a
            href="/leng-lyheang.vcf"
            download
            className="flex min-h-14 items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 font-medium text-white transition-colors hover:bg-blue-800"
          >
            <ContactRound size={18} aria-hidden="true" />
            Save contact
          </a>

          <nav aria-label="Profile and contact links" className="mt-3">
            <ul className="space-y-3">
              {links.map(({ label, detail, href, Icon }) => (
                <li key={href}>
                  <OutLink
                    href={href}
                    className="grid min-h-14 grid-cols-[1.125rem_minmax(0,1fr)_0.875rem] items-center gap-2.5 rounded-xl border border-line px-3 py-2.5 transition-colors hover:border-muted hover:bg-surface sm:gap-3 sm:px-4"
                  >
                    <Icon size={17} aria-hidden="true" />
                    <span className="flex flex-wrap items-baseline justify-between gap-x-2">
                      <span className="text-base">{label}</span>
                      <small className="wrap-anywhere text-xs text-muted sm:text-sm">{detail}</small>
                    </span>
                    <ArrowUpRight size={14} className="text-muted" aria-hidden="true" />
                  </OutLink>
                </li>
              ))}
            </ul>
          </nav>
        </article>
      </main>
    </>
  );
}
