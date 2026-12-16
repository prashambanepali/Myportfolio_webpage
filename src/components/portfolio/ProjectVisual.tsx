import { CarFront, Check, Database, MessageCircle, Upload, Users } from "lucide-react";

type ProjectVisualProps = {
  variant: string;
};

function VisionVisual() {
  return (
    <div className="relative flex h-64 items-center justify-center overflow-hidden bg-primary p-8 sm:h-72" aria-hidden="true">
      <div className="absolute top-5 left-6 font-mono text-[10px] tracking-[0.14em] text-primary-foreground/50 uppercase">Image analysis / 01</div>
      <svg viewBox="0 0 360 210" className="h-full w-full max-w-md text-primary-foreground/70" fill="none">
        <rect x="24" y="12" width="312" height="186" rx="12" stroke="currentColor" strokeOpacity="0.35" />
        <circle cx="268" cy="57" r="20" stroke="currentColor" strokeOpacity="0.55" />
        <path d="M45 166L119 87L165 133L211 79L315 166" stroke="currentColor" strokeWidth="2" />
        <path d="M45 166H315" stroke="currentColor" strokeOpacity="0.35" />
        <rect x="174" y="61" width="102" height="96" rx="4" stroke="var(--color-accent)" strokeWidth="2" strokeDasharray="6 5" />
        <path d="M174 76V61H189M261 61H276V76M276 142V157H261M189 157H174V142" stroke="var(--color-accent)" strokeWidth="3" />
      </svg>
      <span className="absolute right-[12%] bottom-[14%] rounded-full bg-accent px-3 py-1.5 font-mono text-[9px] font-semibold tracking-wide text-accent-foreground uppercase">Region located</span>
    </div>
  );
}

function DataVisual() {
  return (
    <div className="relative flex h-64 items-center justify-center overflow-hidden bg-secondary p-7 sm:h-72" aria-hidden="true">
      <div className="w-full max-w-sm overflow-hidden rounded-2xl border border-foreground/10 bg-card shadow-lg">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <Database className="size-4 text-primary" />
            <span className="text-xs font-semibold">Dataset collection</span>
          </div>
          <span className="rounded-full bg-secondary px-2.5 py-1 font-mono text-[9px] text-primary uppercase">Portal</span>
        </div>
        <div className="space-y-3 p-5">
          {["Collect", "Organize", "Access"].map((label, index) => (
            <div key={label} className="flex items-center gap-3 rounded-xl bg-background px-4 py-3">
              <span className="flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="size-3.5" />
              </span>
              <span className="text-xs font-medium">{label}</span>
              <span className="ml-auto font-mono text-[9px] text-muted-foreground">0{index + 1}</span>
            </div>
          ))}
        </div>
      </div>
      <span className="absolute right-[9%] bottom-[10%] flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground shadow-md">
        <Upload className="size-5" />
      </span>
    </div>
  );
}

function SocialVisual() {
  return (
    <div className="relative flex h-64 items-center justify-center overflow-hidden bg-visual-lavender p-8 sm:h-72" aria-hidden="true">
      <svg className="absolute inset-0 size-full text-foreground/15" viewBox="0 0 500 280" fill="none">
        <path d="M90 70L250 140L410 62M90 210L250 140L410 214" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
      </svg>
      <span className="absolute top-[16%] left-[12%] flex size-12 items-center justify-center rounded-2xl bg-card text-primary shadow-sm"><Users className="size-5" /></span>
      <span className="absolute top-[14%] right-[12%] flex size-12 items-center justify-center rounded-2xl bg-card text-primary shadow-sm"><MessageCircle className="size-5" /></span>
      <span className="absolute bottom-[12%] left-[12%] size-10 rounded-full bg-accent" />
      <span className="absolute right-[12%] bottom-[12%] size-10 rounded-full bg-primary" />
      <div className="relative flex size-28 flex-col items-center justify-center rounded-full border-8 border-card/60 bg-primary text-primary-foreground shadow-lg">
        <Users className="size-8" />
        <span className="mt-1 font-mono text-[9px] tracking-wider uppercase">Connect</span>
      </div>
    </div>
  );
}

function GameVisual() {
  return (
    <div className="relative h-64 overflow-hidden bg-visual-apricot p-7 sm:h-72" aria-hidden="true">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-foreground/55 uppercase">
        <span>Logic meets play</span>
        <span>Level 01</span>
      </div>
      <div className="absolute inset-x-8 top-1/2 grid -translate-y-1/2 grid-cols-4 gap-3">
        <span className="h-16 rounded-xl bg-card/70" />
        <span className="h-16 rounded-xl bg-primary/15" />
        <span className="h-16 rounded-xl bg-card/70" />
        <span className="h-16 rounded-xl bg-primary/15" />
        <span className="h-16 rounded-xl bg-primary/15" />
        <span className="col-span-2 flex h-16 items-center justify-center rounded-xl bg-primary text-accent shadow-lg"><CarFront className="size-8" /></span>
        <span className="h-16 rounded-xl bg-card/70" />
      </div>
      <div className="absolute right-7 bottom-5 left-7 h-1 rounded-full bg-foreground/10">
        <div className="h-full w-2/3 rounded-full bg-primary" />
      </div>
    </div>
  );
}

export function ProjectVisual({ variant }: ProjectVisualProps) {
  if (variant === "vision") return <VisionVisual />;
  if (variant === "data") return <DataVisual />;
  if (variant === "social") return <SocialVisual />;
  return <GameVisual />;
}
