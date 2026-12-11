'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { ChatIcon, StrandMark } from '@/components/icons'
import { defaultWhatsappMessage, nav, whatsappLink } from '@/lib/site'

export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" onClick={close} className="flex items-center gap-2 font-display text-xl font-bold tracking-tight">
          <StrandMark className="h-7 w-5 text-spruce" />
          GuaruToxi
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[0.98rem]">
            {nav.map((item) => {
              const active = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`py-2 underline-offset-[10px] decoration-2 hover:underline ${active ? 'font-semibold underline decoration-signal' : 'text-mute hover:text-ink'}`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsappLink(defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-[5px] bg-spruce px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink md:inline-flex"
          >
            <ChatIcon className="h-5 w-5" />
            Chamar no WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movel"
            className="rounded-[4px] border border-ink/25 px-3.5 py-2 text-sm font-semibold lg:hidden"
          >
            {open ? 'Fechar' : 'Menu'}
          </button>
        </div>
      </div>

      <nav
        id="menu-movel"
        aria-label="Menu"
        hidden={!open}
        className="border-t border-line bg-paper lg:hidden"
      >
        <ul className="wrap flex flex-col py-3">
          {[{ href: '/', label: 'Início' }, ...nav].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={close}
                aria-current={pathname === item.href ? 'page' : undefined}
                className="flex min-h-12 items-center border-b border-line/70 font-display text-2xl font-semibold aria-[current=page]:text-spruce"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
