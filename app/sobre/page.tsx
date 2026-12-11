import type { Metadata } from 'next'
import PageHead from '@/components/page-head'
import WhatsCta from '@/components/whats-cta'

export const metadata: Metadata = {
  title: 'Sobre a clínica',
  description:
    'Como a GuaruToxi faz o exame toxicológico em Guarulhos: coleta de cabelo ou pelos, análise por cromatografia gasosa com espectrometria de massa e laudo em até 48 horas.',
  alternates: { canonical: '/sobre' },
}

const blocks = [
  {
    title: 'Como o exame é feito',
    body: 'Usamos equipamentos modernos e protocolos padronizados para identificar substâncias psicoativas com alto grau de precisão, sempre alinhados às normas do CONTRAN.',
  },
  {
    title: 'Quem faz',
    body: 'Laboratório regularizado e equipe formada por biomédicos e farmacêuticos habilitados, com laudos aceitos em todo o território nacional.',
  },
  {
    title: 'Janela de detecção',
    body: 'Cabelo ou pelos mostram consumo em até 90 dias. Você recebe um laudo claro, objetivo e fácil de apresentar aos órgãos competentes.',
  },
  {
    title: 'O que você pode esperar',
    body: 'Atendimento rápido, resultado em até 48 horas, laudo enviado ao DETRAN sem burocracia e um processo discreto e confortável.',
  },
]

const process = [
  'Coleta de material biológico (cabelo ou pelos) por profissional capacitado.',
  'Processamento em laboratório com controle de qualidade.',
  'Análise por cromatografia gasosa acoplada à espectrometria de massa.',
  'Emissão de laudo técnico assinado digitalmente e integrado aos sistemas oficiais.',
]

export default function SobrePage() {
  return (
    <>
      <PageHead
        title="Uma clínica de exame toxicológico em Cumbica"
        intro="A GuaruToxi faz exames toxicológicos de cabelo ou pelos para quem precisa renovar a CNH, ser admitido em um emprego CLT ou seguir em um concurso público."
      />
      <div className="wrap grid gap-x-16 gap-y-12 md:grid-cols-2">
        {blocks.map((b) => (
          <section key={b.title} className="border-t-2 border-ink pt-6">
            <h2 className="font-display text-2xl font-semibold md:text-3xl">{b.title}</h2>
            <p className="mt-3 max-w-[34rem] text-lg text-mute">{b.body}</p>
          </section>
        ))}
      </div>
      <section aria-labelledby="processo" className="wrap mt-24">
        <h2 id="processo" className="font-display text-[clamp(2rem,4vw,3rem)] font-bold">
          O processo completo
        </h2>
        <ol className="mt-8 grid gap-px overflow-hidden rounded-[4px] bg-line md:grid-cols-4">
          {process.map((p, i) => (
            <li key={p} className="bg-paper-2 p-6">
              <span className="font-display text-sm font-semibold text-spruce">Etapa {i + 1} de {process.length}</span>
              <p className="mt-3 text-lg leading-snug">{p}</p>
            </li>
          ))}
        </ol>
      </section>
      <WhatsCta title="Tem dúvidas sobre o processo?" text="A equipe responde pelo WhatsApp." />
    </>
  )
}
