import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Cosmic Guidance - Your Personal Astrology Advisor',
  description: 'Discover your destiny through face reading, palm reading, mind reading, and comprehensive astrological analysis. Get personalized guidance for all life aspects.',
  keywords: 'astrology, face reading, palm reading, mind reading, horoscope, birth chart, cosmic guidance',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${inter.className} star-bg min-h-screen`}>
        {children}
      </body>
    </html>
  )
}
