'use client'

import { useSearchParams } from 'next/navigation'
import { useId, useState } from 'react'
import { ChatIcon } from '@/components/icons'
import { formatBRL, isPlanId, MAX_INSTALLMENTS, MAX_PEOPLE, plans, quote, quoteMessage, type PlanId } from '@/lib/pricing'
import { whatsappLink } from '@/lib/site'

const installmentOptions = Array.from({ length: MAX_INSTALLMENTS - 1 }, (_, i) => i + 2)

export default function PriceCalculator() {
  const params = useSearchParams()
  const fromUrl = params.get('exame') ?? ''
  const [planId, setPlanId] = useState<PlanId>(isPlanId(fromUrl) ? fromUrl : 'cnh')
  const [people, setPeople] = useState(1)
  const [installments, setInstallments] = useState(1)
  const id = useId()

  const q = quote(planId, people, installments)
  const plan = plans.find((p) => p.id === planId)!

  const legend = 'font-display text-2xl font-semibold'
  const option =
    'flex cursor-pointer items-center justify-between gap-4 rounded-[4px] border-2 border-line bg-paper px-5 py-4 transition-colors hover:border-ink/50 has-[:checked]:border-ink has-[:checked]:bg-signal-soft has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink'

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
      <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend className={legend}>Qual exame você precisa?</legend>
          <div className="mt-4 space-y-3">
            {plans.map((p) => (
              <label key={p.id} className={option}>
                <input
                  type="radio"
                  name={`${id}-plan`}
                  value={p.id}
                  checked={planId === p.id}
                  onChange={() => setPlanId(p.id)}
                  className="sr-only"
                />
                <span>
                  <span className="block text-lg font-semibold">{p.name}</span>
                  <span className="block text-mute">{p.detail}</span>
                </span>
                <span className="font-display text-xl font-semibold tabular-nums">{formatBRL(p.priceCents)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={legend}>Quantas pessoas?</legend>
          <p className="mt-1 text-mute">O preço é por pessoa. Útil se você vem com alguém ou faz o exame pela empresa.</p>
          <div className="mt-4 inline-flex h-14 items-stretch overflow-hidden rounded-[4px] border-2 border-ink">
            <button
              type="button"
              onClick={() => setPeople((n) => Math.max(1, n - 1))}
              disabled={people <= 1}
              aria-label="Uma pessoa a menos"
              className="w-14 text-2xl font-semibold hover:bg-paper-2 disabled:opacity-35"
            >
              -
            </button>
            <label htmlFor={`${id}-people`} className="sr-only">
              Número de pessoas
            </label>
            <input
              id={`${id}-people`}
              type="number"
              inputMode="numeric"
              min={1}
              max={MAX_PEOPLE}
              value={people}
              onChange={(e) => setPeople(quote(planId, Number(e.target.value)).people)}
              className="w-20 border-x-2 border-ink bg-paper text-center font-display text-2xl font-semibold tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
            />
            <button
              type="button"
              onClick={() => setPeople((n) => Math.min(MAX_PEOPLE, n + 1))}
              disabled={people >= MAX_PEOPLE}
              aria-label="Uma pessoa a mais"
              className="w-14 text-2xl font-semibold hover:bg-paper-2 disabled:opacity-35"
            >
              +
            </button>
          </div>
        </fieldset>

        <fieldset>
          <legend className={legend}>Como vai pagar?</legend>
          <div className="mt-4 flex flex-wrap gap-3">
            {[1, ...installmentOptions].map((k) => (
              <label key={k} className={`${option} min-w-[5.5rem] justify-center py-3`}>
                <input
                  type="radio"
                  name={`${id}-pay`}
                  value={k}
                  checked={installments === k}
                  onChange={() => setInstallments(k)}
                  className="sr-only"
                />
                <span className="font-semibold">{k === 1 ? 'À vista' : `${k}x`}</span>
              </label>
            ))}
          </div>
          <p className="mt-3 text-mute">Parcelamento em até 6x sem juros: o total é o mesmo à vista ou parcelado.</p>
        </fieldset>
      </form>

      <aside aria-labelledby={`${id}-resumo`} className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-[4px] bg-ink p-6 text-paper md:p-8">
          <h2 id={`${id}-resumo`} className="font-display text-2xl font-semibold">
            Seu orçamento
          </h2>
          <dl className="mt-6 space-y-3 border-b border-dashed border-paper/30 pb-6">
            <div className="flex justify-between gap-4">
              <dt>{plan.name}</dt>
              <dd className="font-display tabular-nums">{formatBRL(q.unitCents)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Pessoas</dt>
              <dd className="font-display tabular-nums">{q.people}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Pagamento</dt>
              <dd>{q.installments === 1 ? 'À vista' : `${q.installments}x sem juros`}</dd>
            </div>
          </dl>
          <div aria-live="polite" className="pt-6">
            <p className="text-paper/70">Total</p>
            <p className="font-display text-[clamp(2.75rem,6vw,4rem)] leading-none font-bold tabular-nums">{formatBRL(q.totalCents)}</p>
            <p className="mt-3 min-h-[1.6em] text-lg text-signal">
              {q.installments > 1 && (
                <>
                  {q.installments} parcelas de cerca de {formatBRL(q.installmentCents)}
                </>
              )}
            </p>
          </div>
          <p className="mt-4 text-sm text-paper/70">Incluso: {plan.includes.join(', ')}.</p>
          <a
            href={whatsappLink(quoteMessage(q))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whats mt-6 w-full bg-signal text-ink hover:bg-paper"
          >
            <ChatIcon className="h-6 w-6" />
            Enviar orçamento no WhatsApp
          </a>
          <p className="mt-3 text-sm text-paper/60">
            Abre o WhatsApp com este orçamento escrito. Nada é enviado sem você apertar enviar.
          </p>
        </div>
      </aside>
    </div>
  )
}
