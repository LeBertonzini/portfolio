import { projectsData } from '../data/portfolioData'
import { ProjectCard } from './ProjectCard'

export function Projects() {
  return (
    <section
      id="projetos"
      className="border-b border-border bg-paper-alt py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Projetos
          </h2>
          <p className="text-sm text-ink-muted">
            Código aberto no GitHub e publicação online na Vercel.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
