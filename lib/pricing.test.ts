import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatBRL, isPlanId, plans, quote, quoteMessage } from './pricing.ts'

test('published prices are unchanged', () => {
  assert.deepEqual(
    plans.map((p) => [p.id, p.priceCents]),
    [
      ['cnh', 18990],
      ['clt', 19990],
      ['concurso', 24990],
    ],
  )
})

test('single exam paid at once equals the table price', () => {
  const q = quote('cnh')
  assert.equal(q.totalCents, 18990)
  assert.equal(q.installmentCents, 18990)
  assert.equal(formatBRL(q.totalCents), 'R$ 189,90')
})

test('total multiplies by people and never changes with installments', () => {
  for (let k = 1; k <= 6; k++) {
    assert.equal(quote('clt', 3, k).totalCents, 59970)
  }
})

test('installment value is the rounded average of the total', () => {
  const q = quote('clt', 1, 6)
  assert.equal(q.installmentCents, 3332) // 199,90 / 6 = 33,316...
  assert.equal(quote('cnh', 1, 6).installmentCents, 3165)
})

test('inputs are clamped to sane ranges', () => {
  assert.equal(quote('concurso', 0, 0).people, 1)
  assert.equal(quote('concurso', 0, 0).installments, 1)
  assert.equal(quote('concurso', 99, 12).people, 20)
  assert.equal(quote('concurso', 99, 12).installments, 6)
  assert.equal(quote('concurso', Number.NaN, 2.7).people, 1)
  assert.equal(quote('concurso', 1, 2.7).installments, 2)
})

test('unknown plan ids are rejected', () => {
  assert.equal(isPlanId('cnh'), true)
  assert.equal(isPlanId('premium'), false)
  assert.throws(() => quote('premium' as never))
})

test('whatsapp message states plan, people, total and payment', () => {
  const msg = quoteMessage(quote('cnh', 2, 3))
  assert.match(msg, /CNH profissional \(Categorias C, D e E\), 2 pessoas/)
  assert.match(msg, /R\$ 379,80/)
  assert.match(msg, /em 3x sem juros/)
  assert.match(quoteMessage(quote('cnh')), /1 pessoa\. .*à vista/)
})
