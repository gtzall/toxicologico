// Prices and inclusions come from the clinic's published table. Values are in cents to avoid float drift.
export const plans = [
  {
    id: 'cnh',
    name: 'CNH profissional',
    detail: 'Categorias C, D e E',
    priceCents: 18990,
    includes: ['Resultado em 48h', 'Envio direto ao RENACH', 'Coleta indolor'],
  },
  {
    id: 'clt',
    name: 'Corporativo e CLT',
    detail: 'Admissional e periódico',
    priceCents: 19990,
    includes: ['Gestão de laudos', 'Atendimento in-company', 'Faturamento mensal'],
  },
  {
    id: 'concurso',
    name: 'Concursos',
    detail: 'Certificação oficial',
    priceCents: 24990,
    includes: ['Laudo impresso', 'Cadeia de custódia', 'Validade nacional'],
  },
] as const

export type PlanId = (typeof plans)[number]['id']

export const MAX_INSTALLMENTS = 6
export const MAX_PEOPLE = 20

export function isPlanId(value: string): value is PlanId {
  return plans.some((p) => p.id === value)
}

function clampInt(value: number, min: number, max: number) {
  if (!Number.isFinite(value)) return min
  return Math.min(max, Math.max(min, Math.trunc(value)))
}

export interface Quote {
  planId: PlanId
  people: number
  installments: number
  unitCents: number
  totalCents: number
  /** Average per installment, rounded to the cent. The total never changes. */
  installmentCents: number
}

export function quote(planId: PlanId, people = 1, installments = 1): Quote {
  const plan = plans.find((p) => p.id === planId)
  if (!plan) throw new Error(`Unknown plan: ${planId}`)
  const n = clampInt(people, 1, MAX_PEOPLE)
  const k = clampInt(installments, 1, MAX_INSTALLMENTS)
  const totalCents = plan.priceCents * n
  return {
    planId,
    people: n,
    installments: k,
    unitCents: plan.priceCents,
    totalCents,
    installmentCents: Math.round(totalCents / k),
  }
}

export function formatBRL(cents: number) {
  // Plain space instead of the NBSP Intl inserts, so copy and tests stay predictable.
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
    .format(cents / 100)
    .replace(/\s/g, ' ')
}

export function quoteMessage(q: Quote) {
  const plan = plans.find((p) => p.id === q.planId)!
  const who = q.people === 1 ? '1 pessoa' : `${q.people} pessoas`
  const pay =
    q.installments === 1 ? 'à vista' : `em ${q.installments}x sem juros`
  return (
    `Olá, GuaruToxi! Quero fazer o exame toxicológico: ${plan.name} (${plan.detail}), ${who}. ` +
    `Pelo site, o total é ${formatBRL(q.totalCents)}, pagamento ${pay}. Pode confirmar?`
  )
}
