import { Linkedin, Loader2, Mail, MapPin, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { profile } from "@/lib/portfolio";

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(profile.location)}&z=13&output=embed`;

function isSuccessResponse(data: unknown): boolean {
  return typeof data === "object" && data !== null && "success" in data && String(data.success) === "true";
}

async function sendMessage(form: HTMLFormElement): Promise<boolean> {
  const formData = new FormData(form);
  // Web3Forms public access key: it is meant to live in client code and only delivers to the owner's inbox.
  formData.append("access_key", "956d916c-3589-4ad0-b31d-6c79d5e304f9");
  formData.append("from_name", `${profile.name} — Portfolio`);
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { Accept: "application/json" },
    body: formData,
    // Never leave the visitor stuck on "Sending…" if the service doesn't answer.
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) return false;
  const data: unknown = await response.json();
  return isSuccessResponse(data);
}

const contactDetails = [
  { icon: MapPin, label: "Location", value: profile.location, href: undefined },
  { icon: Mail, label: "Email me", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Linkedin, label: "LinkedIn", value: "prashamshya-banepali", href: profile.linkedin },
];

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const ok = await sendMessage(form);
      setStatus(ok ? "sent" : "error");
      if (ok) form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.14em] text-primary uppercase">05 / Contact</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Get in touch.</h2>
          <p className="mt-5 leading-7 text-muted-foreground">
            Have a question, an opportunity, or an idea to collaborate on? Send a message and I&apos;ll get back to you.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[2fr_3fr]">
          <div className="flex flex-col gap-6 rounded-[1.5rem] border border-border bg-card p-7">
            {contactDetails.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-semibold">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer" : undefined}
                      className="mt-1 block truncate text-sm text-muted-foreground hover:text-foreground"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-muted-foreground">{value}</p>
                  )}
                </div>
              </div>
            ))}
            <iframe
              title={`Map of ${profile.location}`}
              src={mapSrc}
              className="mt-2 h-64 w-full flex-1 rounded-xl border border-border"
              sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <form onSubmit={handleSubmit} className="rounded-[1.5rem] border border-border bg-card p-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Your name
                <input name="name" type="text" required autoComplete="name" className={fieldClass} />
              </label>
              <label className="block text-sm font-medium">
                Your email
                <input name="email" type="email" required autoComplete="email" className={fieldClass} />
              </label>
            </div>
            <label className="mt-5 block text-sm font-medium">
              Subject
              <input name="subject" type="text" required className={fieldClass} />
            </label>
            <label className="mt-5 block text-sm font-medium">
              Message
              <textarea name="message" required rows={8} className={`${fieldClass} resize-y`} />
            </label>
            {/* Honeypot field that bots fill in and people never see. */}
            <input type="checkbox" name="botcheck" tabIndex={-1} className="hidden" aria-hidden="true" />

            <div className="mt-6 flex flex-col items-center gap-4">
              <p role="status" aria-live="polite" className="min-h-5 text-center text-sm">
                {status === "sent" ? <span className="text-primary">Your message has been sent. Thank you!</span> : null}
                {status === "error" ? (
                  <span className="text-destructive">
                    Something went wrong. Please try again or{" "}
                    <a href={`mailto:${profile.email}`} className="font-semibold underline underline-offset-2">
                      email me directly
                    </a>
                    .
                  </span>
                ) : null}
              </p>
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-60"
              >
                {status === "sending" ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
