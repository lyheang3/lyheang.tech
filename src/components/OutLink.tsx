import type { ReactNode } from "react";

export function OutLink({
  href,
  className,
  title,
  children,
}: {
  href: string;
  className?: string;
  title?: string;
  children: ReactNode;
}) {
  const mail = href.startsWith("mailto:");
  return (
    <a
      href={href}
      className={className}
      title={title}
      rel={mail ? "me" : "me noreferrer noopener"}
      {...(mail ? {} : { target: "_blank" })}
    >
      {children}
      {mail ? null : <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
