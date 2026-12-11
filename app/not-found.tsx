import type { Metadata } from 'next'
import Link from 'next/link'
import { StrandMark } from '@/components/icons'

export const metadata: Metadata = { title: 'Página não encontrada', robots: { index: false } }

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[70dvh] flex-col justify-center py-20">
      <StrandMark className="h-16 w-12 text-spruce" />
      <h1 className="mt-6 max-w-[18ch] font-display text-[clamp(2.4rem,6vw,4.5rem)] font-bold">
        Essa página não existe
      </h1>
      <p className="mt-4 max-w-xl text-xl text-mute">
        O endereço pode ter mudado. Os preços, as dúvidas e o endereço da clínica estão nos links abaixo.
      </p>
      <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
        <li><Link href="/" className="btn-quiet">Página inicial</Link></li>
        <li><Link href="/precos" className="btn-quiet">Preços</Link></li>
        <li><Link href="/contato" className="btn-quiet">Endereço e contato</Link></li>
      </ul>
    </div>
  )
}
