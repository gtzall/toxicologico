import type { Metadata } from 'next'
import { Suspense } from 'react'
import PageHead from '@/components/page-head'
import PriceCalculator from '@/components/price-calculator'

export const metadata: Metadata = {
  title: 'Preços do exame toxicológico',
  description:
    'Preços do exame toxicológico em Guarulhos: CNH C, D e E por R$ 189,90, CLT por R$ 199,90 e concursos por R$ 249,90, em até 6x sem juros. Simule o total.',
  alternates: { canonical: '/precos' },
}

function CalculatorSkeleton() {
  return (
    <div aria-hidden="true" className="grid animate-pulse gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
      <div className="space-y-3">
        <div className="h-8 w-72 rounded-[3px] bg-paper-2" />
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-[84px] rounded-[4px] bg-paper-2" />
        ))}
      </div>
      <div className="h-[460px] rounded-[4px] bg-ink/85" />
    </div>
  )
}

export default function PrecosPage() {
  return (
    <>
      <PageHead
        title="Preço na tela, sem surpresa no balcão"
        intro="Escolha o exame, quantas pessoas e como vai pagar. O total aparece na hora e você pode mandar o orçamento direto para o nosso WhatsApp."
      />
      <div className="wrap">
        <Suspense fallback={<CalculatorSkeleton />}>
          <PriceCalculator />
        </Suspense>
      </div>
    </>
  )
}
