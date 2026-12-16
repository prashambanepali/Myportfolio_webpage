import { ArrowDown, ArrowUpRight, BrainCircuit, Code2, MapPin, Network, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { profile } from "@/lib/portfolio";

type FocusArea = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

const focusAreas: FocusArea[] = [
  { number: "01", title: "Deep learning", description: "Teaching machines to see", icon: BrainCircuit },
  { number: "02", title: "Software", description: "Turning ideas into tools", icon: Code2 },
  { number: "03", title: "Networks", description: "Understanding connections", icon: Network },
  { number: "04", title: "Security", description: "Learning to build with care", icon: ShieldCheck },
];

export function Hero() {
  return (
    <section id="top" className="scroll-mt-24 overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:px-12 lg:py-24">
        <div className="max-w-3xl">
          <div className="mb-7 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 font-mono text-[11px] font-medium tracking-wide uppercase">
              <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
              {profile.availability}
            </span>
            <span className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">Portfolio / {profile.name}</span>
          </div>

          <h1 className="text-balance text-5xl leading-[1.02] font-semibold tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            Turning curiosity into <span className="text-primary">practical solutions.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">{profile.introduction}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              Explore my work
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              Connect on LinkedIn
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 flex flex-col items-start gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:gap-2">
            <span className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
              {profile.location}
            </span>
            <span className="mx-2 hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
            <span>Khwopa College of Engineering</span>
          </div>
        </div>

        <div className="relative lg:pl-4">
          <div className="absolute -top-5 -right-3 -z-10 size-32 rounded-full bg-accent sm:-right-5" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] bg-primary p-5 text-primary-foreground shadow-xl sm:p-7">
            <div className="flex items-center justify-between border-b border-primary-foreground/20 pb-5 font-mono text-[11px] tracking-[0.14em] uppercase">
              <span>Fields I&apos;m exploring</span>
              <span className="text-primary-foreground/60">01 — 04</span>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {focusAreas.map((area) => {
                const Icon = area.icon;
                return (
                  <div key={area.number} className="min-h-44 rounded-2xl bg-primary-foreground/10 p-5">
                    <div className="flex items-start justify-between">
                      <Icon className="size-7 text-accent" strokeWidth={1.6} aria-hidden="true" />
                      <span className="font-mono text-[10px] text-primary-foreground/50">{area.number}</span>
                    </div>
                    <h2 className="mt-8 text-base font-semibold">{area.title}</h2>
                    <p className="mt-1.5 text-xs leading-5 text-primary-foreground/65">{area.description}</p>
                  </div>
                );
              })}
            </div>
            <div className="mt-5 flex items-center gap-3 border-t border-primary-foreground/20 pt-5">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              <p className="font-mono text-[10px] tracking-[0.12em] text-primary-foreground/70 uppercase">Always learning. Always building.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
