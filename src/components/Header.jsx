import { navLinks, profileData } from '../data/portfolioData'

export function Header() {
  return (
    <header className="border-b border-border bg-paper">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <a
          href="#"
          className="font-display text-base font-semibold tracking-tight text-ink transition-colors hover:text-coral-text"
        >
          {profileData.brandName}
        </a>

        <nav aria-label="Navegação principal">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-ink-muted">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
