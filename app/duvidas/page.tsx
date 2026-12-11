import type { Metadata } from 'next'
import PageHead from '@/components/page-head'
import WhatsCta from '@/components/whats-cta'
import { faqs } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Dúvidas sobre o exame toxicológico',
  description:
    'Validade do exame, substâncias, remédios, cabelo ou pelos, jejum, concursos, prazo do resultado e as penalidades do art. 165-B do CTB.',
  alternates: { canonical: '/duvidas' },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
}

export default function DuvidasPage() {
  return (
    <>
      <PageHead title="Dúvidas frequentes" intro="Respostas curtas para as perguntas mais comuns sobre o exame." />
      <div className="wrap">
        <div className="max-w-3xl border-t-2 border-ink">
          {faqs.map((f, i) => (
            <details key={f.question} name="duvidas" open={i === 0} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                <h2 className="font-display text-xl font-semibold md:text-2xl">{f.question}</h2>
                <span aria-hidden="true" className="mt-1 grid size-8 shrink-0 place-items-center rounded-[3px] border-2 border-ink text-xl leading-none">
                  <span className="transition-transform duration-300 group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="max-w-[42rem] pb-7 text-lg text-mute">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <WhatsCta title="Não achou a sua dúvida?" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
    </>
  )
}
