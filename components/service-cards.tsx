import Link from 'next/link'
import Halftone, { type HalftoneShape } from '@/components/halftone'
import { formatBRL, plans, type PlanId } from '@/lib/pricing'

export const services: { id: PlanId; title: string; shape: HalftoneShape; summary: string }[] = [
  {
    id: 'cnh',
    title: 'Renovação da CNH',
    shape: 'torus',
    summary: 'Categorias C, D e E. O laudo vai direto para o sistema do DETRAN, com resultado em até 48 horas.',
  },
  {
    id: 'clt',
    title: 'Admissão e CLT',
    shape: 'card',
    summary: 'Admissional, periódico e demissional conforme a NR-7, com laudo técnico para a empresa.',
  },
  {
    id: 'concurso',
    title: 'Concursos públicos',
    shape: 'seal',
    summary: 'Polícia Militar, Civil, Federal, Guarda Municipal e outros, seguindo o edital. Traga o seu no dia da coleta.',
  },
]

export default function ServiceCards() {
  return (
    <ul className="mt-12 grid gap-4 md:grid-cols-3">
      {services.map((s) => {
        const plan = plans.find((p) => p.id === s.id)!
        return (
          <li key={s.id} className="group relative flex flex-col overflow-hidden rounded-[4px] bg-[#1c3229] ring-1 ring-paper/10">
            <Halftone shape={s.shape} cell={5} samples={5000} tilt={0.5} zoom={1.1} className="block aspect-[5/4] w-full text-signal" />
            <div className="flex flex-1 flex-col gap-3 p-6">
              <h3 className="font-display text-2xl font-semibold">
                <Link href={`/servicos#${s.id}`} className="after:absolute after:inset-0 focus-visible:outline-none">
                  {s.title}
                </Link>
              </h3>
              <p className="text-paper/75">{s.summary}</p>
              <p className="mt-auto pt-4 font-display text-3xl font-semibold tabular-nums">
                {formatBRL(plan.priceCents)}
                <span className="ml-2 font-sans text-base font-normal text-paper/65">por pessoa</span>
              </p>
            </div>
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[4px] ring-2 ring-signal opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100" />
          </li>
        )
      })}
    </ul>
  )
}
