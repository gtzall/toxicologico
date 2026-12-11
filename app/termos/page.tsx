import type { Metadata } from 'next'
import Link from 'next/link'
import LegalNote from '@/components/legal-note'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Termos de uso',
  description: 'Condições de uso do site da GuaruToxi: caráter informativo, preços, calculadora e links para serviços de terceiros.',
  alternates: { canonical: '/termos' },
}

export default function TermosPage() {
  return (
    <div className="wrap pt-12 md:pt-20">
      <h1 className="font-display text-[clamp(2.4rem,6vw,4.25rem)] font-bold">Termos de uso</h1>
      <p className="mt-4 text-mute">Última atualização: dezembro de 2026.</p>
      <LegalNote />
      <div className="prose-clinic mt-10 max-w-3xl text-lg">
        <p>Ao usar este site, você concorda com as condições abaixo.</p>

        <h2>Para que serve o site</h2>
        <p>
          O site apresenta os serviços da GuaruToxi, os preços e as respostas às dúvidas mais comuns. As informações são
          gerais e não substituem a orientação da equipe no atendimento nem o texto oficial das leis e editais.
        </p>

        <h2>Preços e calculadora</h2>
        <p>
          Os preços publicados são por pessoa. A calculadora soma os valores e mostra uma estimativa das parcelas; o valor
          exato de cada parcela pode variar alguns centavos por arredondamento, mas o total não muda. Em caso de diferença
          entre o site e o atendimento, a equipe confirma o valor antes do pagamento.
        </p>

        <h2>Informações legais</h2>
        <p>
          Os trechos sobre o Código de Trânsito Brasileiro, multas e prazos foram escritos para facilitar a leitura. Confira
          sempre a legislação em vigor e as regras do seu edital ou empresa.
        </p>

        <h2>Links de terceiros</h2>
        <p>
          WhatsApp e Google Maps são serviços de terceiros, com termos e políticas próprios. Veja também a nossa{' '}
          <Link href="/privacidade">política de privacidade</Link>.
        </p>

        <h2>Contato</h2>
        <p>
          Dúvidas sobre estes termos: <a href={`mailto:${site.email}`}>{site.email}</a> ou {site.phoneDisplay}.
        </p>
      </div>
    </div>
  )
}
