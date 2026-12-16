import { ArrowUpRight, GraduationCap, Lightbulb, MapPin } from "lucide-react";

import { education, profile, skills, training } from "@/lib/portfolio";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.14em] text-accent uppercase">02 / About me</p>
            <h2 className="mt-5 max-w-xl text-4xl leading-[1.08] font-semibold tracking-[-0.04em] sm:text-5xl">
              A builder&apos;s mindset, grounded in curiosity.
            </h2>
          </div>
          <div className="max-w-xl lg:pt-12">
            <p className="text-lg leading-8 text-primary-foreground/85">{profile.about}</p>
            <p className="mt-5 leading-7 text-primary-foreground/65">{profile.approach}</p>
          </div>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-primary-foreground/15 sm:grid-cols-3">
          <div className="bg-primary p-6">
            <MapPin className="size-5 text-accent" aria-hidden="true" />
            <p className="mt-5 font-mono text-[10px] tracking-wider text-primary-foreground/50 uppercase">Based in</p>
            <p className="mt-2 font-medium">{profile.location}</p>
          </div>
          <div className="bg-primary p-6">
            <GraduationCap className="size-5 text-accent" aria-hidden="true" />
            <p className="mt-5 font-mono text-[10px] tracking-wider text-primary-foreground/50 uppercase">Studying at</p>
            <p className="mt-2 font-medium">Khwopa College of Engineering</p>
          </div>
          <div className="bg-primary p-6">
            <Lightbulb className="size-5 text-accent" aria-hidden="true" />
            <p className="mt-5 font-mono text-[10px] tracking-wider text-primary-foreground/50 uppercase">Interested in</p>
            <p className="mt-2 font-medium">Software & intelligent systems</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.14em] text-primary uppercase">03 / Skills & tools</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">A growing technical toolkit.</h2>
          <p className="mt-5 leading-7 text-muted-foreground">Languages, development tools, and technologies I’m exploring through coursework, training, and hands-on projects.</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {skills.map((group, index) => (
            <article key={group.title} className="rounded-[1.5rem] border border-border bg-card p-7">
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-xl bg-secondary font-mono text-xs font-semibold text-primary">0{index + 1}</span>
                <span className="h-px w-12 bg-border" aria-hidden="true" />
              </div>
              <h3 className="mt-7 text-xl font-semibold tracking-tight">{group.title}</h3>
              <ul className="mt-6 space-y-3">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="scroll-mt-24 border-y border-border bg-card">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.14em] text-primary uppercase">04 / Learning journey</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Education meets exploration.</h2>
        </div>

        <div className="mt-12 grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <h3 className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">Formal education</h3>
            <div className="mt-7 space-y-0">
              {education.map((item) => (
                <article key={item.title} className="relative border-l border-border pb-9 pl-7 last:pb-0">
                  <span className="absolute top-1 -left-[5px] size-2.5 rounded-full bg-primary ring-4 ring-card" aria-hidden="true" />
                  <p className="font-mono text-[11px] font-medium text-primary">{item.date}</p>
                  <h4 className="mt-2 text-lg font-semibold tracking-tight">{item.title}</h4>
                  <p className="mt-1.5 text-sm font-medium">{item.institution}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">Training & fellowships</h3>
            <ul className="mt-7 divide-y divide-border border-y border-border">
              {training.map((item, index) => (
                <li key={item} className="flex items-start gap-4 py-4">
                  <span className="mt-0.5 font-mono text-[10px] text-primary">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-sm leading-6">{item}</span>
                  <ArrowUpRight className="ml-auto size-4 shrink-0 text-muted-foreground/50" aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
