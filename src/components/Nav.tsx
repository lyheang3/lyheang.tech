import { socials, type SocialKind } from "../content/portfolio.ts";
import { wrap } from "../lib/layout.ts";
import { GitHubIcon, InstagramIcon, LinkedInIcon, MailIcon } from "./Icons.tsx";
import { OutLink } from "./OutLink.tsx";

const icons: Record<SocialKind, typeof GitHubIcon> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  email: MailIcon,
};

export function Nav() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className={`${wrap} flex h-14 items-center justify-between`}>
        <a href="#top" className="font-serif text-[1.15rem] tracking-[-0.02em] text-ink">
          Lyheang.
        </a>
        <nav aria-label="Profiles">
          <ul className="flex items-center gap-0.5">
            {socials.map((link) => {
              if (!link.href) return null;
              const Icon = icons[link.kind];
              return (
                <li key={link.kind}>
                  <OutLink
                    href={link.href}
                    className="flex size-9 items-center justify-center text-white/70 transition duration-300 hover:-translate-y-0.5 hover:text-white"
                  >
                    <Icon />
                    <span className="sr-only">{link.label}</span>
                  </OutLink>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
