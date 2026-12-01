import { profileData } from '../data/portfolioData'

export function Hero() {
  return (
    <section className="border-b border-border bg-paper py-14 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-8">
          <p className="mb-4 text-xs font-semibold tracking-[0.14em] text-coral-text uppercase">
            Portfólio · {profileData.location}
          </p>

          <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl lg:leading-[1.06]">
            {profileData.fullName}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            17 anos, de Osvaldo Cruz, no interior de SP.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projetos"
              className="inline-flex items-center justify-center rounded-full bg-coral px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-coral-hover"
            >
              Ver projetos
            </a>
            <a
              href="#contato"
              className="inline-flex items-center justify-center rounded-full border border-border bg-paper-alt px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              Contato
            </a>
          </div>
        </div>

        <aside
          aria-label="Selo de qualidade técnica"
          className="rounded-xl border border-border bg-paper-alt p-5 lg:col-span-4"
        >
          <div className="flex items-center gap-2.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full bg-coral"
              aria-hidden="true"
            />
            <span className="font-display text-xs font-semibold tracking-[0.12em] text-ink uppercase">
              Lighthouse &amp; PWA
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Projetos ajustados para celular e computador, prontos para instalar
            como aplicativo (<strong className="font-semibold text-ink">PWA</strong>) e testados com{' '}
            <strong className="font-semibold text-ink">Lighthouse</strong>.
          </p>
        </aside>
      </div>
    </section>
  )
}
