import { projects } from "@/lib/portfolio";

import { ProjectVisual } from "./ProjectVisual";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 border-y border-border bg-card">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.14em] text-primary uppercase">01 / Selected work</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Projects shaped by curiosity.</h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-muted-foreground lg:justify-self-end">
            A selection of projects across deep learning, web development, and interactive programming—each one a chance to learn by building.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.id} className="group overflow-hidden rounded-[1.75rem] border border-border bg-background transition-transform duration-300 hover:-translate-y-1">
              <ProjectVisual variant={project.visual} />
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 font-mono text-[10px] tracking-[0.12em] uppercase">
                  <span className="text-primary">{project.category}</span>
                  <span className="text-muted-foreground">Project {project.number}</span>
                </div>
                <h3 className="mt-5 text-2xl leading-tight font-semibold tracking-[-0.03em]">{project.name}</h3>
                <p className="mt-2 text-sm font-medium text-primary">{project.title}</p>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-border bg-card px-3 py-1.5 font-mono text-[10px] text-muted-foreground">{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
