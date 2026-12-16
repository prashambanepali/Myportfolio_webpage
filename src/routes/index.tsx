import { createFileRoute } from "@tanstack/react-router";

import { About, Education, Skills } from "@/components/portfolio/Background";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { Header } from "@/components/portfolio/Header";
import { Hero } from "@/components/portfolio/Hero";
import { Projects } from "@/components/portfolio/Projects";
import { profile } from "@/lib/portfolio";

const description = "Portfolio of Prashamshya Banepali, a Computer Engineering student exploring software development, deep learning, networking, and cybersecurity.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${profile.name} — Computer Engineering Portfolio` },
      { name: "description", content: description },
      { property: "og:title", content: `${profile.name} — Computer Engineering Portfolio` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
