import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Momoa Investments | Guardians of Tomorrow',
  description: 'Join a movement empowering sustainable innovation, preserving our planet, and uplifting authentic craftsmanship. Invest in Nature, Craft, and Community with Jason Momoa.',
  generator: 'v0.app',
  keywords: ['investment', 'sustainable', 'conservation', 'Jason Momoa', 'venture capital', 'green investments'],
  authors: [{ name: 'Momoa Investments' }],
  openGraph: {
    title: 'Momoa Investments | Guardians of Tomorrow',
    description: 'Join a movement empowering sustainable innovation, preserving our planet, and uplifting authentic craftsmanship.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0B1F2A',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${spaceGrotesk.variable} ${inter.variable} font-sans antialiased bg-[#0B1F2A] text-[#F8FAFC]`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
