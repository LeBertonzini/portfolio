export function ProjectPreview({ alt }) {
  return (
    <div className="overflow-hidden border-b border-border bg-paper-alt p-5">
      <svg
        viewBox="0 0 480 240"
        className="h-auto w-full rounded-lg border border-border bg-paper"
        role="img"
        aria-label={alt}
      >
        <title>{alt}</title>
        {/* Barra superior de navegador */}
        <rect x="0" y="0" width="480" height="32" fill="#efede7" />
        <line x1="0" y1="32" x2="480" y2="32" stroke="#dcd8cf" strokeWidth="1" />
        <circle cx="20" cy="16" r="4" fill="#d94e5c" />
        <circle cx="34" cy="16" r="4" fill="#dcd8cf" />
        <circle cx="48" cy="16" r="4" fill="#dcd8cf" />

        {/* Bloco editorial simulando desktop */}
        <rect x="24" y="52" width="110" height="10" rx="5" fill="#d94e5c" />
        <rect x="24" y="72" width="220" height="18" rx="4" fill="#18181b" />
        <rect x="24" y="98" width="180" height="12" rx="4" fill="#18181b" opacity="0.25" />
        <rect x="24" y="118" width="205" height="8" rx="4" fill="#18181b" opacity="0.15" />
        <rect x="24" y="132" width="165" height="8" rx="4" fill="#18181b" opacity="0.15" />

        {/* Botão de inscrição */}
        <rect x="24" y="156" width="108" height="28" rx="14" fill="#d94e5c" />
        <rect x="44" y="167" width="68" height="6" rx="3" fill="#ffffff" />

        {/* Prévia mobile à direita mostrando responsividade e PWA */}
        <rect
          x="306"
          y="48"
          width="146"
          height="172"
          rx="14"
          fill="#efede7"
          stroke="#dcd8cf"
          strokeWidth="1.5"
        />
        <rect x="358" y="58" width="42" height="4" rx="2" fill="#dcd8cf" />
        <rect x="322" y="74" width="114" height="42" rx="6" fill="#f5f3ef" stroke="#dcd8cf" />
        <rect x="332" y="86" width="66" height="8" rx="4" fill="#18181b" />
        <rect x="332" y="100" width="90" height="6" rx="3" fill="#d94e5c" />

        {/* Linhas da programação e formulário no celular */}
        <rect x="322" y="128" width="114" height="22" rx="4" fill="#f5f3ef" stroke="#dcd8cf" />
        <rect x="322" y="158" width="114" height="22" rx="4" fill="#f5f3ef" stroke="#dcd8cf" />
        <rect x="322" y="188" width="114" height="20" rx="10" fill="#d94e5c" />
      </svg>
    </div>
  )
}
