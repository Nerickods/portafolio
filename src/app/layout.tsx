import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navbar, Footer, AnimatedBackground } from '@/shared/components'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Erick Segoviano | Desarrollador de Software a Medida',
  description: 'Más que un desarrollador, soy tu socio estratégico. Creo software a medida que escala contigo, diseñado para impactar y construido para durar.',
  keywords: ['desarrollador', 'software', 'frontend', 'UI/UX', 'React', 'Next.js', 'México'],
  authors: [{ name: 'Erick Segoviano' }],
  openGraph: {
    title: 'Erick Segoviano | Desarrollador de Software a Medida',
    description: 'Más que un desarrollador, soy tu socio estratégico. Creo software a medida que escala contigo.',
    type: 'website',
    locale: 'es_MX',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Erick Segoviano | Desarrollador de Software a Medida',
    description: 'Más que un desarrollador, soy tu socio estratégico. Creo software a medida que escala contigo.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans antialiased">
        {/* Fondo animado global */}
        <AnimatedBackground />

        {/* Navbar */}
        <Navbar />

        {/* Main content */}
        <main className="relative min-h-screen pt-20">
          {children}
        </main>

        {/* Footer */}
        <Footer />
      </body>
    </html>
  )
}
