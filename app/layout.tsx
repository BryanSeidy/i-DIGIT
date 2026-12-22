import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Header } from '../components/header'
import { Footer } from '../components/footer'

const siteUrl = 'https://idigit.pages.dev'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'i-DIGIT | Présence digitale, sites web et solutions technologiques au Cameroun', template: '%s | i-DIGIT' },
  description: 'i-DIGIT accompagne les indépendants, PME et organisations au Cameroun avec des offres de présence digitale, création de sites web professionnels et maintenance informatique, ainsi que des solutions d’énergie, de sécurité et de réseaux.',
  applicationName: 'i-DIGIT',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'i-DIGIT — Présence digitale et intégration de solutions technologiques',
    description: 'Présence digitale, sites web professionnels, maintenance informatique et solutions techniques au Cameroun.',
    url: siteUrl,
    siteName: 'i-DIGIT',
    locale: 'fr_CM',
    type: 'website',
  },
  icons: { icon: '/brand/idigit-symbol.svg' },
  manifest: '/site.webmanifest',
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#222E3A' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body><Header /><main>{children}</main><Footer /></body></html>
}
