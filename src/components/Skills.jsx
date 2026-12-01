import { skillsData } from '../data/portfolioData'

export function Skills() {
  return (
    <section
      id="habilidades"
      className="border-b border-border bg-paper py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          O que eu sei usar
        </h2>

        <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {skillsData.map((skill) => (
            <li
              key={skill.name}
              className="rounded-xl border border-border bg-paper-alt p-5"
            >
              <h3 className="font-display text-lg font-semibold text-ink">
                {skill.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                {skill.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
