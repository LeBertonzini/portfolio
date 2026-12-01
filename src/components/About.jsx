import { profileData } from '../data/portfolioData'

export function About() {
  return (
    <section id="sobre" className="border-b border-border bg-paper py-14 sm:py-20">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Sobre mim
          </h2>
        </div>

        <div className="md:col-span-8">
          <p className="text-base leading-relaxed text-ink sm:text-lg">
            {profileData.aboutText}
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold tracking-[0.1em] text-ink-muted uppercase">
                Cidade
              </dt>
              <dd className="mt-1 font-display text-base font-medium text-ink">
                {profileData.location}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.1em] text-ink-muted uppercase">
                Foco técnico
              </dt>
              <dd className="mt-1 font-display text-base font-medium text-ink">
                React, Tailwind CSS, PWA e Lighthouse
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
