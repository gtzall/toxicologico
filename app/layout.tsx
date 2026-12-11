import type { Metadata, Viewport } from 'next'
import { Atkinson_Hyperlegible, Familjen_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Header from '@/components/header'
import Footer from '@/components/footer'
import WhatsBar from '@/components/whats-bar'
import { site } from '@/lib/site'
import './globals.css'

const body = Atkinson_Hyperlegible({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-body', display: 'swap' })
const head = Familjen_Grotesk({ subsets: ['latin'], variable: '--font-head', weight: ['500', '600', '700'], display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'GuaruToxi | Exame toxicológico em Guarulhos para CNH, CLT e concursos',
    template: '%s | GuaruToxi',
  },
  description:
    'Exame toxicológico de cabelo ou pelos em Cumbica, Guarulhos. CNH categorias C, D e E, admissional CLT e concursos. Resultado em até 48 horas e preços publicados no site.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: site.name,
    url: site.url,
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#edf0eb',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['MedicalClinic', 'LocalBusiness'],
  '@id': `${site.url}/#clinica`,
  name: site.name,
  description: 'Exames toxicológicos de cabelo ou pelos para CNH (categorias C, D e E), admissão CLT e concursos públicos.',
  url: site.url,
  telephone: site.phoneE164,
  email: site.email,
  image: `${site.url}/opengraph-image`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.postalCode,
    addressCountry: 'BR',
  },
  hasMap: site.mapsUrl,
  areaServed: { '@type': 'City', name: 'Guarulhos' },
  priceRange: 'R$ 189,90 a R$ 249,90',
  currenciesAccepted: 'BRL',
  medicalSpecialty: 'https://schema.org/Toxicologic',
  availableService: [
    { '@type': 'MedicalTest', name: 'Exame toxicológico para CNH categorias C, D e E' },
    { '@type': 'MedicalTest', name: 'Exame toxicológico admissional e periódico (CLT)' },
    { '@type': 'MedicalTest', name: 'Exame toxicológico para concursos públicos' },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${body.variable} ${head.variable}`}>
      <body className="flex min-h-dvh flex-col pb-20 antialiased md:pb-0">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
        >
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        <Analytics />
      </body>
    </html>
  )
}
