import { wrap } from "../lib/layout.ts";

export function Footer() {
  return (
    <footer className={`${wrap} border-t border-line py-8`}>
      <p className="text-sm text-faint">© 2026 Leng Lyheang. Built with curiosity.</p>
    </footer>
  );
}
