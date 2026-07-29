import { Link } from "react-router-dom";
import { ArrowUpRight, FolderKanban } from "lucide-react";
import { GithubIcon } from "../ui/SocialIcons";
import { projects } from "../../data/homeData";

function ProjectCard({ project }) {
  const visibleTech = project.tech.slice(0, 3);
  const hiddenCount = project.tech.length - visibleTech.length;
  const externalHref = project.liveUrl ?? project.github;

  return (
    <div className="group/item surface-border relative flex h-full flex-col overflow-hidden rounded-[20px] border bg-white shadow-none transition-all duration-500 hover:-translate-y-0.5 hover:border-zinc-300 dark:bg-zinc-950 dark:hover:border-zinc-700">
      <div className="relative aspect-21/9 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
        {project.image ? (
          <img
            src={project.image}
            alt={project.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover/item:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full flex-col justify-between bg-linear-to-br from-zinc-100 to-zinc-200 p-4 dark:from-zinc-900 dark:to-zinc-800">
            <span className="text-2xl font-black text-zinc-300 dark:text-zinc-700">
              {project.name.charAt(0)}
            </span>
            {project.metrics?.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="min-w-0">
                    <p className="text-[15px] font-black tracking-tight text-zinc-800 dark:text-zinc-100">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-[9px] font-bold tracking-[0.14em] text-zinc-500 uppercase">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="relative flex min-w-0 flex-1 flex-col p-4">
        <div className="mb-1.5 flex items-start justify-between gap-2">
          <p className="pt-0.5 text-[9px] font-black tracking-[0.22em] text-zinc-400 uppercase dark:text-zinc-500">
            {project.category}
          </p>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label="View source on GitHub"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border surface-border-subtle bg-white/80 text-zinc-500 transition-all hover:scale-105 hover:bg-zinc-100 hover:text-zinc-900 active:scale-95 dark:bg-zinc-900/50 dark:hover:bg-zinc-800/50 dark:hover:text-white"
            >
              <GithubIcon className="h-3 w-3" />
            </a>
          )}
        </div>

        <p className="line-clamp-2 text-[17px] leading-[1.2] font-extrabold tracking-tight text-zinc-900 transition-colors group-hover/item:text-zinc-700 dark:text-white dark:group-hover/item:text-zinc-100">
          {project.name}
        </p>
        <p className="mt-2 line-clamp-2 text-[12px] leading-[1.55] font-medium text-zinc-600 dark:text-zinc-400">
          {project.summary ?? project.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1">
          {visibleTech.map((tech) => (
            <span
              key={tech}
              className="rounded-full border surface-border-subtle bg-zinc-100/90 px-1.5 py-0.5 text-[8.5px] font-bold tracking-[0.12em] text-zinc-600 uppercase dark:bg-zinc-900/50 dark:text-zinc-400"
            >
              {tech}
            </span>
          ))}
          {hiddenCount > 0 && (
            <span className="rounded-full border surface-border-subtle bg-zinc-100/90 px-1.5 py-0.5 text-[8.5px] font-bold tracking-[0.12em] text-zinc-500 uppercase dark:bg-zinc-900/50">
              +{hiddenCount}
            </span>
          )}
        </div>

        <div className="mt-auto pt-3">
          {externalHref ? (
            <a
              href={externalHref}
              target="_blank"
              rel="noreferrer"
              className="group/cta flex w-full items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-3 py-2 text-[11px] font-bold tracking-wide text-white transition-all active:scale-[0.98] dark:bg-white dark:text-zinc-900"
            >
              {project.ctaLabel}
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
            </a>
          ) : (
            <Link
              to="/projects"
              className="group/cta flex w-full items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-3 py-2 text-[11px] font-bold tracking-wide text-white transition-all active:scale-[0.98] dark:bg-white dark:text-zinc-900"
            >
              {project.ctaLabel}
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProjects() {
  return (
    <div className="surface-card relative flex flex-col gap-8 overflow-hidden p-8">
      <div className="relative z-10 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-[10px] font-black tracking-[0.25em] text-zinc-500 uppercase md:text-[11px] dark:text-zinc-400">
          <FolderKanban className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
          Featured Projects
        </h2>
        <Link
          to="/projects"
          className="group/link flex items-center gap-1 text-[10px] font-black tracking-[0.2em] text-zinc-400 uppercase transition-colors hover:text-zinc-900 dark:hover:text-white"
        >
          View All
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
        </Link>
      </div>

      <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
