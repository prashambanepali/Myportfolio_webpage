import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

import { profile } from "@/lib/portfolio";

const navigation = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          aria-label="Prashamshya Banepali, back to top"
        >
          <img
            src={profile.photo}
            alt=""
            width={44}
            height={55}
            className="h-[55px] w-11 shrink-0 rounded-lg object-contain ring-2 ring-primary ring-offset-2 ring-offset-background"
          />
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold tracking-tight">{profile.name}</span>
            <span className="hidden text-xs text-muted-foreground sm:block">Computer Engineering Student</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring md:flex"
        >
          Let&apos;s connect
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>

        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {menuOpen ? (
        <nav id="mobile-navigation" className="border-t border-border bg-background px-5 py-5 md:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-3 text-base font-medium hover:bg-secondary"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex items-center justify-between rounded-xl bg-primary px-4 py-3.5 font-semibold text-primary-foreground"
            >
              Connect on LinkedIn
              <ArrowUpRight className="size-5" aria-hidden="true" />
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
