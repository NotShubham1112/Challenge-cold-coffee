import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

// Unified sans-serif system. Saans is the licensed reference face described in
// BRAND_KIT.md; Geist is the shipped implementation and fallback everywhere.
const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Resume Enchantment — Your GitHub has a story. Make it a resume.',
  description: 'Turn public GitHub projects and repository evidence into a resume draft you can review, edit, and stand behind.',
  applicationName: 'Resume Enchantment',
  openGraph: {
    title: 'Resume Enchantment — Your GitHub has a story. Make it a resume.',
    description: 'Turn your real projects into a professional resume, backed by the work you have actually done.',
    type: 'website',
    siteName: 'Resume Enchantment',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Resume Enchantment',
    description: 'Your GitHub has a story. Make it your resume.',
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} bg-[var(--cc-paper)]`}>
      <body>{children}</body>
    </html>
  )
}
