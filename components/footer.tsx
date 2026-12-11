import Link from 'next/link'
import { nav, site } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-ink text-paper">
      <div className="wrap grid gap-12 pt-16 pb-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="max-w-sm text-paper/80">
            Exame toxicológico de cabelo ou pelos para CNH, CLT e concursos, em Cumbica, Guarulhos.
          </p>
          <address className="mt-6 not-italic text-paper/80">
            {site.address.street}
            <br />
            {site.address.district}, {site.address.city} - {site.address.state}
            <br />
            {site.address.postalCode}
          </address>
        </div>

        <div>
          <h2 className="font-display text-lg font-semibold">Fale com a gente</h2>
          <ul className="mt-4 space-y-2 text-paper/80">
            <li>
              <a href={`tel:${site.phoneE164}`} className="hover:text-paper hover:underline">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="break-all hover:text-paper hover:underline">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-paper hover:underline">
                Ver no Google Maps
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="font-display text-lg font-semibold">Páginas</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-paper/80">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-paper hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacidade" className="hover:text-paper hover:underline">
                Privacidade
              </Link>
            </li>
            <li>
              <Link href="/termos" className="hover:text-paper hover:underline">
                Termos de uso
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Giant wordmark; the strand runs through it as the one living detail. */}
      <div className="relative select-none" aria-hidden="true">
        <div className="absolute inset-x-0 top-[38%] h-10 overflow-hidden">
          <svg viewBox="0 0 2400 60" preserveAspectRatio="none" className="footer-strand h-full w-[200%] text-signal">
            <path d="M0 30 C 150 0, 250 60, 400 30 S 650 0, 800 30 S 1050 60, 1200 30 S 1450 0, 1600 30 S 1850 60, 2000 30 S 2250 0, 2400 30" fill="none" stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <p className="wrap font-display text-[clamp(4.5rem,19vw,17rem)] leading-[0.8] font-bold tracking-[-0.05em] text-paper/95">
          GuaruToxi
        </p>
      </div>

      <div className="wrap flex flex-col gap-2 border-t border-paper/15 py-6 text-sm text-paper/65 md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} GuaruToxi. Guarulhos, SP.</p>
        <p>Site sem cadastro e sem formulário: o contato acontece pelo WhatsApp, telefone ou e-mail.</p>
      </div>
    </footer>
  )
}
