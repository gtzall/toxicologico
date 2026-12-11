import { ChatIcon } from '@/components/icons'
import { defaultWhatsappMessage, whatsappLink } from '@/lib/site'

// Thumb-reach WhatsApp button on phones; the header carries it on larger screens.
export default function WhatsBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 p-3 backdrop-blur-sm md:hidden">
      <a
        href={whatsappLink(defaultWhatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-whats w-full"
      >
        <ChatIcon className="h-6 w-6" />
        Chamar no WhatsApp
      </a>
    </div>
  )
}
