import {
  ArrowUpRight,
  Bot,
  ChartColumn,
  Clapperboard,
  Download,
  Gamepad2,
  Globe,
  Network,
  Scissors,
  ShoppingBag,
  Smartphone,
  Ticket,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { webProjects } from "@/lib/data/projects";
import { sectionSpacing } from "@/lib/section-style";
import type { SectionProps, WebProject } from "@/lib/types";

function hostOf(url?: string): string {
  return url ? new URL(url).host : "Coming soon";
}

/** One glyph per project, shown in the glowing banner on each card. */
const glyphs: Record<string, LucideIcon> = {
  pulselog: Smartphone,
  "campus-life": Gamepad2,
  cartel: ShoppingBag,
  "fuo-halloween-gate-pass": Ticket,
  "clip-it": Scissors,
  "ai-film-studio": Clapperboard,
  jarvis: Bot,
  "business-intelligence": ChartColumn,
  "great-val-hq": Network,
};

function ProjectCard({ project, index }: { project: WebProject; index: number }) {
  const Glyph = glyphs[project.id] ?? Globe;

  return (
    <Reveal as="li" delay={(index % 3) * 0.1}>
      <TiltCard className="card beam flex h-full flex-col !p-0 overflow-hidden">
        {/* Browser-window header */}
        <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-accent/70" />
          <span className="ml-3 truncate rounded-md bg-black/30 px-3 py-1 font-mono text-xs text-code">
            {project.platformLabel ?? hostOf(project.url)}
          </span>
        </div>

        {/* Glowing glyph banner: gold and cyan light behind a faint grid */}
        <div
          aria-hidden="true"
          className="relative flex h-24 items-center justify-center overflow-hidden border-b border-white/10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 120%, rgb(229 169 60 / 0.35), transparent 55%), radial-gradient(circle at 85% -20%, rgb(56 189 248 / 0.28), transparent 55%), linear-gradient(rgb(255 255 255 / 0.04) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.04) 1px, transparent 1px)",
            backgroundSize: "auto, auto, 24px 24px, 24px 24px",
          }}
        >
          <Glyph
            size={44}
            strokeWidth={1.4}
            className="text-accent drop-shadow-[0_0_18px_rgb(229_169_60/0.65)]"
          />
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <p className="eyebrow">{project.category}</p>
            {project.isThisSite || project.status === "in-progress" ? (
              <span className="shrink-0 whitespace-nowrap rounded-full border border-accent/40 px-2.5 py-0.5 font-mono text-xs text-accent">
                {project.isThisSite ? "This site" : "In progress"}
              </span>
            ) : null}
          </div>
          <h3 className="mt-4 text-2xl">{project.name}</h3>
          <p className="mt-3 text-ink-muted">{project.description}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="rounded-full border border-code/30 bg-code/10 px-3 py-1 font-mono text-xs text-code"
              >
                {item}
              </li>
            ))}
          </ul>

          {!project.url ? (
            project.action?.note ? (
              <p className="mt-7 font-mono text-xs text-ink-muted">{project.action.note}</p>
            ) : null
          ) : project.kind === "app" ? (
            <div className="mt-7 flex flex-col items-start gap-2">
              <a href={project.url} className="btn-glass">
                {project.action?.label ?? "Download"}
                <Download size={18} aria-hidden="true" />
                <span className="sr-only"> (downloads the {project.name} Android app)</span>
              </a>
              {project.action?.note ? (
                <p className="font-mono text-xs text-ink-muted">{project.action.note}</p>
              ) : null}
            </div>
          ) : (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass mt-7 self-start"
            >
              {project.action?.label ?? "Visit site"}
              <ArrowUpRight size={18} aria-hidden="true" />
              <span className="sr-only"> (opens {project.name} in a new tab)</span>
            </a>
          )}
        </div>
      </TiltCard>
    </Reveal>
  );
}

export function ProjectsSection({ page = false }: SectionProps) {
  const sites = webProjects.filter((p) => p.kind !== "app");
  const apps = webProjects.filter((p) => p.kind === "app");

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className={sectionSpacing(page, "raised")}
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="projects-title"
            as={page ? "h1" : "h2"}
            large={page}
            eyebrow="Projects"
            title="Websites & apps I've built."
            description="Live sites, apps and tools, designed and developed end to end. Open the live ones to see the real thing."
          />
        </Reveal>

        <h3 className="eyebrow mb-5">Websites & platforms</h3>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sites.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </ul>

        <h3 className="eyebrow mb-5 mt-14">Apps & tools in the workshop</h3>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {apps.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
