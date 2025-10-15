import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Dream Auto Fix - Service Auto Profesional București',
  description: 'Dream Auto Fix - Service auto profesional în București. Reparații motor, revizii, schimb ulei, diagnosticare și multe altele. Contact: 0727034384',
  keywords: 'service auto, reparații auto, revizii auto, București, Dream Auto Fix, schimb ulei, diagnosticare auto',
  authors: [{ name: 'Dream Auto Fix' }],
  creator: 'Dream Auto Fix',
  publisher: 'Dream Auto Fix',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://dreamautofix.ro'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Dream Auto Fix - Service Auto Profesional București',
    description: 'Dream Auto Fix - Service auto profesional în București. Reparații motor, revizii, schimb ulei, diagnosticare și multe altele.',
    url: 'https://dreamautofix.ro',
    siteName: 'Dream Auto Fix',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Dream Auto Fix - Service Auto Profesional',
      },
    ],
    locale: 'ro_RO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dream Auto Fix - Service Auto Profesional București',
    description: 'Dream Auto Fix - Service auto profesional în București. Reparații motor, revizii, schimb ulei, diagnosticare și multe altele.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ro">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#ef4444" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  )
}
