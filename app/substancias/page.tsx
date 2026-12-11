import type { Metadata } from 'next'
import Link from 'next/link'
import PageHead from '@/components/page-head'
import WhatsCta from '@/components/whats-cta'
import { substances } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Substâncias detectadas',
  description:
    'O exame toxicológico de cabelo ou pelos detecta maconha, cocaína, opiáceos, anfetaminas, metanfetaminas, ecstasy (MDMA) e mazindol, com janela de até 90 dias.',
  alternates: { canonical: '/substancias' },
}

const examples: Record<string, string> = {
  'Maconha e derivados': 'Inclui os derivados da cannabis.',
  'Cocaína e derivados': 'Inclui crack e merla.',
  Opiáceos: 'Heroína, morfina e codeína.',
  Anfetaminas: 'Conhecidas como rebites.',
  Metanfetaminas: 'Rebites, speed e ice.',
  'Ecstasy (MDMA)': 'MDMA e MDA.',
  Mazindol: 'Inibidor de apetite. Também faz parte da lista analisada.',
}

export default function SubstanciasPage() {
  return (
    <>
      <PageHead
        title="O que o exame detecta"
        intro="O laboratório procura substâncias psicoativas na amostra de cabelo ou pelos. A janela de detecção é de até 90 dias."
      />
      <div className="wrap">
        <ul className="grid border-t-2 border-ink sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
          {substances.map((s) => (
            <li key={s} className="border-b border-line py-6">
              <h2 className="font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold">{s}</h2>
              <p className="mt-2 text-mute">{examples[s]}</p>
            </li>
          ))}
        </ul>
        <section aria-labelledby="remedios" className="mt-16 grid gap-6 rounded-[4px] bg-paper-2 p-6 md:grid-cols-[1fr_2fr] md:p-10">
          <h2 id="remedios" className="font-display text-3xl font-bold">E os meus remédios?</h2>
          <p className="text-lg">
            Não precisa parar de tomar. Informe todos os medicamentos em uso no momento da coleta: o laboratório considera
            essa informação para diferenciar tratamento médico de possível uso indevido. Outras respostas estão em{' '}
            <Link href="/duvidas" className="font-semibold underline underline-offset-4">dúvidas</Link>.
          </p>
        </section>
      </div>
      <WhatsCta />
    </>
  )
}
