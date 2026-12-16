import { ArrowUp, ArrowUpRight, Linkedin } from "lucide-react";

import { profile } from "@/lib/portfolio";

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="relative overflow-hidden rounded-[2rem] bg-accent px-6 py-12 text-accent-foreground sm:px-12 sm:py-16">
          <div className="absolute -top-16 -right-12 size-56 rounded-full border-[36px] border-accent-foreground/8" aria-hidden="true" />
          <p className="relative font-mono text-xs font-medium tracking-[0.14em] uppercase">Ready for the next challenge</p>
          <div className="relative mt-5 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 className="max-w-2xl text-4xl leading-[1.05] font-semibold tracking-[-0.045em] sm:text-5xl">Let&apos;s build something useful.</h2>
              <p className="mt-5 max-w-xl leading-7 text-accent-foreground/70">I’m looking for opportunities to learn, contribute, and grow with a team that values curiosity and practical thinking.</p>
            </div>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-3 rounded-full bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <Linkedin className="size-5" aria-hidden="true" />
              Connect on LinkedIn
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold">{profile.name}</p>
            <p className="mt-1 text-xs text-muted-foreground">Computer Engineering Student · {profile.location}</p>
          </div>
          <a href="#top" className="inline-flex w-fit items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium hover:bg-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
            Back to top
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
