import type { Metadata } from 'next'
import PageHead from '@/components/page-head'
import WhatsComposer from '@/components/whats-composer'
import { MailIcon, PhoneIcon, PinIcon } from '@/components/icons'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contato e endereço',
  description:
    'GuaruToxi na Avenida Santos Dumont, 246A, Cumbica, Guarulhos - SP. WhatsApp e telefone (11) 94937-9725, e-mail contato@guarutoxic.com.br.',
  alternates: { canonical: '/contato' },
}

export default function ContatoPage() {
  const row = 'flex items-start gap-4 border-b border-line py-5'
  return (
    <>
      <PageHead
        title="Fale com a GuaruToxi"
        intro="Tire dúvidas, confira o movimento antes de vir ou peça informações sobre laudos para empresas."
      />
      <div className="wrap grid gap-14 lg:grid-cols-2">
        <section aria-labelledby="canais">
          <h2 id="canais" className="font-display text-3xl font-bold">Endereço e canais</h2>
          <ul className="mt-4 border-t-2 border-ink">
            <li className={row}>
              <PinIcon className="mt-1 h-6 w-6 shrink-0 text-spruce" />
              <div>
                <address className="text-lg not-italic">
                  {site.address.street}
                  <br />
                  {site.address.district}, {site.address.city} - {site.address.state}, {site.address.postalCode}
                </address>
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block font-semibold underline underline-offset-4">
                  Abrir no Google Maps
                </a>
              </div>
            </li>
            <li className={row}>
              <PhoneIcon className="mt-1 h-6 w-6 shrink-0 text-spruce" />
              <div>
                <a href={`tel:${site.phoneE164}`} className="text-lg font-semibold underline underline-offset-4">
                  {site.phoneDisplay}
                </a>
                <p className="text-mute">Telefone e WhatsApp</p>
              </div>
            </li>
            <li className={row}>
              <MailIcon className="mt-1 h-6 w-6 shrink-0 text-spruce" />
              <a href={`mailto:${site.email}`} className="break-all text-lg font-semibold underline underline-offset-4">
                {site.email}
              </a>
            </li>
          </ul>
          <p className="mt-6 max-w-md text-mute">
            Não precisa agendar: o atendimento é por ordem de chegada.
          </p>
        </section>
        <section aria-labelledby="mensagem" className="rounded-[4px] border-2 border-ink p-6 md:p-8">
          <h2 id="mensagem" className="font-display text-3xl font-bold">Escreva sua mensagem</h2>
          <p className="mt-2 mb-6 text-mute">Monte o texto aqui e ele abre pronto no WhatsApp.</p>
          <WhatsComposer />
        </section>
      </div>
    </>
  )
}
