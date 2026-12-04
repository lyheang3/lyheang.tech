import { wrap } from "../lib/layout.ts";

export function Footer() {
  return (
    <footer className={`${wrap} flex flex-wrap items-center justify-between gap-3 border-t border-line py-8`}>
      <p className="text-sm text-faint">© 2026 Leng Lyheang. Built with curiosity.</p>
      <a href="/links/" className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
        Links
      </a>
    </footer>
  );
}
