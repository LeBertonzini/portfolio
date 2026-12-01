import { profileData } from '../data/portfolioData'

export function Contact() {
  return (
    <footer id="contato" className="bg-paper py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Contato
            </h2>
          </div>

          <div className="space-y-6 md:col-span-8">
            <ul className="space-y-4">
              <li className="border-b border-border pb-4">
                <span className="block text-xs font-semibold tracking-[0.1em] text-ink-muted uppercase">
                  E-mail
                </span>
                <a
                  href={`mailto:${profileData.email}`}
                  className="mt-1 inline-block break-all font-display text-lg font-medium text-ink underline decoration-coral decoration-2 underline-offset-4 transition-colors hover:text-coral-text"
                >
                  {profileData.email}
                </a>
              </li>

              <li className="border-b border-border pb-4">
                <span className="block text-xs font-semibold tracking-[0.1em] text-ink-muted uppercase">
                  GitHub
                </span>
                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block font-display text-lg font-medium text-ink underline decoration-coral decoration-2 underline-offset-4 transition-colors hover:text-coral-text"
                >
                  {profileData.githubUsername}
                </a>
              </li>
            </ul>

            <p className="pt-4 text-sm text-ink-muted">
              {profileData.fullName} · {profileData.location}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
