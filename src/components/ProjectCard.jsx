import { ProjectPreview } from './ProjectPreview'

export function ProjectCard({ project }) {
  const hasPwaBadge = project.technologies.includes('PWA')

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-paper">
      <ProjectPreview alt={project.previewAlt} />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
            {project.title}
          </h3>
          {hasPwaBadge && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-paper-alt px-3 py-1 text-xs font-medium text-ink">
              <span
                className="h-1.5 w-1.5 rounded-full bg-coral"
                aria-hidden="true"
              />
              Lighthouse &amp; PWA
            </span>
          )}
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
          <div>
            <p className="text-xs font-semibold tracking-[0.08em] text-ink uppercase">
              O que é
            </p>
            <p className="mt-1">{project.whatItIs}</p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.08em] text-ink uppercase">
              {project.whatIDidLabel}
            </p>
            <p className="mt-1">{project.whatIDid}</p>
          </div>
        </div>

        {project.technologies.length > 0 && (
          <ul
            aria-label={`Tecnologias usadas em ${project.title}`}
            className="mt-6 flex flex-wrap gap-2"
          >
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-border bg-paper-alt px-2.5 py-1 text-xs font-medium text-ink"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-coral-hover"
            >
              Ver site no ar
            </a>
          )}
          {project.codeUrl && (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-border bg-paper px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              Ver código no GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
