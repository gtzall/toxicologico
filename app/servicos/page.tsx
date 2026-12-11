import type { Metadata } from 'next'
import Link from 'next/link'
import Halftone from '@/components/halftone'
import PageHead from '@/components/page-head'
import { ChatIcon } from '@/components/icons'
import { services } from '@/components/service-cards'
import { formatBRL, plans } from '@/lib/pricing'
import { whatsappLink } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Serviços: CNH, CLT e concursos',
  description:
    'Exame toxicológico para renovação da CNH categorias C, D e E, admissão CLT conforme NR-7 e concursos públicos em Guarulhos. Veja o que está incluso e o preço de cada um.',
  alternates: { canonical: '/servicos' },
}

export default function ServicosPage() {
  return (
    <>
      <PageHead
        title="Três motivos para fazer o exame"
        intro="O exame é o mesmo tipo de análise de cabelo ou pelos. O que muda é para onde vai o laudo e o que acompanha cada serviço."
      />
      <div className="wrap space-y-6">
        {services.map((s) => {
          const plan = plans.find((p) => p.id === s.id)!
          return (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-titulo`}
              className="grid scroll-mt-24 overflow-hidden rounded-[4px] bg-ink text-paper md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
            >
              <Halftone shape={s.shape} cell={6} samples={6000} tilt={0.5} zoom={1.1} className="block aspect-[4/3] w-full text-signal md:aspect-auto md:h-full md:min-h-80" />
              <div className="flex flex-col gap-4 p-6 md:p-10">
                <h2 id={`${s.id}-titulo`} className="font-display text-[clamp(2rem,4vw,3rem)] font-bold">
                  {s.title}
                </h2>
                <p className="max-w-xl text-lg text-paper/80">{s.summary}</p>
                <dl className="mt-2 grid gap-4 border-t border-paper/15 pt-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-sm text-paper/65">Para quem</dt>
                    <dd className="mt-1 font-semibold">{plan.detail}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-paper/65">Preço por pessoa</dt>
                    <dd className="mt-1 font-display text-2xl font-semibold tabular-nums">
                      {formatBRL(plan.priceCents)} <span className="font-sans text-base font-normal text-paper/65">em até 6x sem juros</span>
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-sm text-paper/65">Incluso</dt>
                    <dd className="mt-1">
                      <ul className="flex flex-wrap gap-2">
                        {plan.includes.map((f) => (
                          <li key={f} className="rounded-[3px] border border-paper/25 px-3 py-1">
                            {f}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
                <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-2">
                  <a
                    href={whatsappLink(`Olá, GuaruToxi! Quero fazer o exame toxicológico: ${plan.name} (${plan.detail}). Pode me passar as orientações?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whats bg-signal text-ink hover:bg-paper"
                  >
                    <ChatIcon className="h-6 w-6" />
                    Pedir pelo WhatsApp
                  </a>
                  <Link href={`/precos?exame=${s.id}`} className="btn-quiet text-paper">
                    Simular o valor
                  </Link>
                </div>
              </div>
            </section>
          )
        })}
      </div>
    </>
  )
}
