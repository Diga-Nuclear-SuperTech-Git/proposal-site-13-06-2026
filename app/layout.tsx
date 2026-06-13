import './globals.css'
import type { Metadata } from 'next'
import { Fraunces, Inter } from 'next/font/google'

const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-display', weight: ['500', '700', '900'] })
const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  title: 'The Proposal | Will You Be Mine?',
  description: 'A cinematic, interactive proposal experience blending technology, romance, and cosmic storytelling.',
  metadataBase: new URL('https://your-proposal-site.vercel.app'),
  openGraph: {
    title: 'The Proposal | Will You Be Mine?',
    description: 'A cinematic, interactive proposal experience blending technology, romance, and cosmic storytelling.',
    type: 'website'
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-ink text-white">
      <body className={`${fraunces.variable} ${inter.variable} font-sans`}>
        {children}
      </body>
    </html>
  )
}
