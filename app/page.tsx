import Link from 'next/link'
import Halftone from '@/components/halftone'
import ExamTimeline from '@/components/exam-timeline'
import ServiceCards from '@/components/service-cards'
import { ChatIcon, PinIcon } from '@/components/icons'
import { defaultWhatsappMessage, site, whatsappLink } from '@/lib/site'

const label = [
  { term: 'Amostra', value: 'Cabelo (mínimo 3 cm) ou pelos do corpo' },
  { term: 'Janela de detecção', value: 'Consumo em até 90 dias' },
  { term: 'Validade do exame', value: '90 dias a partir da coleta' },
  { term: 'Resultado', value: 'Em até 48 horas após a amostra chegar ao laboratório' },
  { term: 'Atendimento', value: 'Por ordem de chegada, sem jejum' },
]

const steps = [
  {
    title: 'Agendar ou vir direto',
    body: 'Não precisa agendar: o atendimento é por ordem de chegada. Se quiser saber como está o movimento, mande uma mensagem no WhatsApp antes de sair de casa.',
  },
  {
    title: 'Coletar',
    body: 'Um profissional capacitado retira uma pequena amostra de cabelo ou de pelos. Não dói, não precisa de jejum e não muda a sua aparência. Conte quais remédios você usa.',
  },
  {
    title: 'Laboratório',
    body: 'A amostra é analisada por cromatografia gasosa acoplada à espectrometria de massa, com protocolos alinhados às normas do CONTRAN.',
  },
  {
    title: 'Resultado',
    body: 'O laudo fica pronto em até 48 horas depois que a amostra chega ao laboratório. Para CNH, ele entra direto no sistema do RENACH.',
  },
] as const

export default function Home() {
  return (
    <>
      <section className="wrap grid items-center gap-8 pt-10 pb-12 md:min-h-[calc(100dvh-4rem)] md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] md:pt-6">
        <div>
          <h1 className="max-w-[16ch] font-display text-[clamp(2.6rem,6.6vw,5.6rem)] font-bold">
            Exame toxicológico em Guarulhos para CNH, CLT e concursos
          </h1>
          <p className="mt-6 max-w-[38rem] text-xl text-mute">
            Coleta de cabelo ou pelos, sem dor e sem jejum, na Avenida Santos Dumont, em Cumbica. Os preços estão no site,
            do jeito que você vai pagar.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
            <a href={whatsappLink(defaultWhatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn-whats">
              <ChatIcon className="h-6 w-6" />
              Chamar no WhatsApp
            </a>
            <Link href="/precos" className="btn-quiet">
              Ver preços
            </Link>
          </div>
        </div>

        <div className="relative">
          <Halftone
            shape="strand"
            interactive
            cell={6}
            samples={9000}
            tilt={0.15}
            zoom={0.92}
            className="block h-72 w-full text-spruce md:h-[min(44rem,calc(100dvh-7rem))]"
          />
          {/* Measuring bracket: the real minimum hair length for the sample. */}
          <div aria-hidden="true" className="absolute top-[18%] bottom-[18%] left-0 hidden items-center gap-3 md:flex">
            <span className="h-full w-3 border-y-2 border-l-2 border-ink" />
            <span className="max-w-[7rem] text-sm leading-tight text-mute">mínimo de 3 cm de cabelo, ou pelos do corpo</span>
          </div>
        </div>
      </section>

      {/* Specimen label: the plain facts, styled like the label on a sample envelope. */}
      <section aria-labelledby="etiqueta" className="wrap">
        <div className="rounded-[3px] border-2 border-ink bg-paper">
          <div className="flex items-center justify-between gap-4 border-b-2 border-ink px-5 py-3">
            <h2 id="etiqueta" className="font-display text-lg font-semibold">
              O exame em uma etiqueta
            </h2>
            <span aria-hidden="true" className="h-6 w-28 bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_2px,transparent_2px_4px,var(--color-ink)_4px_7px,transparent_7px_9px)]" />
          </div>
          <dl className="grid sm:grid-cols-2 lg:grid-cols-5">
            {label.map((f) => (
              <div key={f.term} className="border-ink/20 px-5 py-4 not-last:border-b sm:border-r lg:border-b-0 lg:last:border-r-0">
                <dt className="text-sm text-mute">{f.term}</dt>
                <dd className="mt-1 font-semibold leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="caminho" className="wrap mt-28 md:mt-40">
        <div className="mb-14 max-w-2xl">
          <h2 id="caminho" className="font-display text-[clamp(2rem,4.4vw,3.5rem)] font-bold">
            Do balcão ao laudo, em quatro paradas
          </h2>
          <p className="mt-4 text-lg text-mute">Sem letra miúda. É assim que funciona.</p>
        </div>
        <ExamTimeline steps={steps} />
      </section>

      <section aria-labelledby="servicos" className="mt-28 bg-ink py-20 text-paper md:mt-40 md:py-28">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="servicos" className="max-w-xl font-display text-[clamp(2rem,4.4vw,3.5rem)] font-bold">
              Para que você precisa do exame?
            </h2>
            <Link href="/servicos" className="btn-quiet text-paper">
              Detalhes de cada serviço
            </Link>
          </div>
          <ServiceCards />
        </div>
      </section>

      <section aria-labelledby="onde" className="wrap mt-28 grid gap-10 md:mt-36 md:grid-cols-2">
        <div>
          <h2 id="onde" className="font-display text-[clamp(2rem,4.4vw,3.5rem)] font-bold">
            Onde fica
          </h2>
          <address className="mt-6 text-2xl not-italic leading-snug">
            {site.address.street}
            <br />
            {site.address.district}, {site.address.city} - {site.address.state}
            <br />
            {site.address.postalCode}
          </address>
        </div>
        <div className="flex flex-col justify-end gap-4 md:items-start">
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-quiet gap-2">
            <PinIcon className="h-5 w-5" />
            Abrir no Google Maps
          </a>
          <p className="max-w-md text-mute">
            Prefere ligar? O número é{' '}
            <a href={`tel:${site.phoneE164}`} className="font-semibold text-ink underline underline-offset-4">
              {site.phoneDisplay}
            </a>
            , o mesmo do WhatsApp.
          </p>
        </div>
      </section>
    </>
  )
}
