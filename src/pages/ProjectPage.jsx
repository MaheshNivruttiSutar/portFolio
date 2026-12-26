import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "../components/ui/SocialIcons";
import { projects } from "../data/homeData";

export default function ProjectPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white">Projects</h1>
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
          QA automation and test management at Celigo, plus personal full-stack work.
        </p>
      </div>

      <div className="space-y-4">
        {projects.map((project) => (
          <article key={project.id} className="surface-card p-6 md:p-8">
            <p className="text-[9px] font-black tracking-[0.22em] text-zinc-400 uppercase">{project.category}</p>
            <h2 className="mt-2 text-xl font-bold text-zinc-900 dark:text-white">{project.name}</h2>
            <p className="mt-2 text-sm leading-relaxed font-medium text-zinc-600 dark:text-zinc-400">
              {project.summary ?? project.description}
            </p>

            {project.metrics?.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-[14px] border surface-border-subtle bg-zinc-50/80 px-3 py-2.5 dark:bg-zinc-900/40"
                  >
                    <p className="text-sm font-black tracking-tight text-zinc-900 dark:text-white">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-[9px] font-bold tracking-[0.14em] text-zinc-500 uppercase">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {project.highlights && (
              <ul className="mt-4 space-y-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13px] leading-relaxed font-medium text-zinc-600 dark:text-zinc-400"
                  >
                    <span className="mt-px shrink-0 font-mono text-[11px] text-zinc-400 dark:text-zinc-600">
                      &gt;_
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border surface-border-subtle bg-zinc-100/90 px-2 py-0.5 text-[9px] font-bold tracking-[0.12em] text-zinc-600 uppercase dark:bg-zinc-900/50 dark:text-zinc-400"
                >
                  {tech}
                </span>
              ))}
            </div>

            {(project.liveUrl || project.github) && (
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group/cta inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3 py-2 text-[11px] font-bold tracking-wide text-white transition-all active:scale-[0.98] dark:bg-white dark:text-zinc-900"
                  >
                    Live Demo
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border surface-border-subtle bg-white/80 px-3 py-2 text-[11px] font-bold tracking-wide text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:bg-zinc-900/50 dark:text-zinc-300 dark:hover:bg-zinc-800/50 dark:hover:text-white"
                  >
                    <GithubIcon className="h-3 w-3" />
                    GitHub
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
