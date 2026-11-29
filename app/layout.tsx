import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DODGE — Ready. Set. Dodge!',
  description: 'One ball. No brakes. Just you against the track. Play DODGE, the endless neon arcade survival game.',
  openGraph: {
    title: 'DODGE — Ready. Set. Dodge!',
    description: 'How long can you stay in the game? Download DODGE on Google Play.',
    type: 'website',
    siteName: 'DODGE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DODGE — Ready. Set. Dodge!',
    description: 'One ball. No brakes. Just you against the track.',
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
  colorScheme: 'dark',
  themeColor: '#0e0b29',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
