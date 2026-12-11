'use client'

import { useId, useState } from 'react'
import { ChatIcon } from '@/components/icons'
import { whatsappLink } from '@/lib/site'

const reasons = ['Renovação da CNH', 'Admissão ou CLT', 'Concurso público', 'Outra dúvida'] as const

function composeMessage(name: string, reason: string, text: string) {
  const hello = name.trim() ? `Olá, GuaruToxi! Meu nome é ${name.trim()}.` : 'Olá, GuaruToxi!'
  const about = ` Assunto: ${reason}.`
  const body = text.trim() ? ` ${text.trim()}` : ''
  return `${hello}${about}${body}`
}

// Builds a prefilled WhatsApp message in the browser. Nothing typed here is sent to the website.
export default function WhatsComposer() {
  const id = useId()
  const [name, setName] = useState('')
  const [reason, setReason] = useState<string>(reasons[0])
  const [text, setText] = useState('')
  const message = composeMessage(name, reason, text)

  const field = 'mt-2 w-full rounded-[4px] border-2 border-line bg-paper px-4 py-3 text-lg focus:border-ink'

  return (
    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); window.open(whatsappLink(message), '_blank', 'noopener,noreferrer') }}>
      <div>
        <label htmlFor={`${id}-name`} className="font-semibold">
          Seu nome <span className="font-normal text-mute">(opcional)</span>
        </label>
        <input id={`${id}-name`} value={name} onChange={(e) => setName(e.target.value)} maxLength={60} autoComplete="given-name" className={field} />
      </div>
      <div>
        <label htmlFor={`${id}-reason`} className="font-semibold">
          Assunto
        </label>
        <select id={`${id}-reason`} value={reason} onChange={(e) => setReason(e.target.value)} className={field}>
          {reasons.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${id}-text`} className="font-semibold">
          Mensagem <span className="font-normal text-mute">(opcional)</span>
        </label>
        <textarea id={`${id}-text`} value={text} onChange={(e) => setText(e.target.value)} maxLength={500} rows={4} className={`${field} resize-y`} />
        <p className="mt-2 text-sm text-mute">Não precisa contar detalhes de saúde aqui. Isso a equipe orienta na hora da coleta.</p>
      </div>
      <div className="rounded-[4px] bg-paper-2 p-4">
        <p className="text-sm text-mute">Prévia da mensagem</p>
        <p className="mt-1">{message}</p>
      </div>
      <button type="submit" className="btn-whats w-full sm:w-auto">
        <ChatIcon className="h-6 w-6" />
        Abrir no WhatsApp
      </button>
      <p className="text-sm text-mute">
        O que você escreve aqui não é enviado para o site nem guardado. Só monta o texto que abre no seu WhatsApp.
      </p>
    </form>
  )
}
