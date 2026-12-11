import { ChatIcon } from '@/components/icons'
import { defaultWhatsappMessage, whatsappLink } from '@/lib/site'

export default function WhatsCta({ title = 'Ficou alguma dúvida?', text = 'Mande uma mensagem. A conversa já abre com um texto pronto, é só enviar.', message = defaultWhatsappMessage }: { title?: string; text?: string; message?: string }) {
  return (
    <section aria-label={title} className="wrap mt-24">
      <div className="flex flex-col gap-6 rounded-[4px] bg-signal px-6 py-8 md:flex-row md:items-center md:justify-between md:px-10 md:py-10">
        <div>
          <h2 className="font-display text-3xl font-bold">{title}</h2>
          <p className="mt-2 max-w-xl text-lg">{text}</p>
        </div>
        <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn-whats shrink-0">
          <ChatIcon className="h-6 w-6" />
          Chamar no WhatsApp
        </a>
      </div>
    </section>
  )
}
