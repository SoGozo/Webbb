
import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Probe - The Future of Browsing',
  description: 'Fast, secure, and privacy-focused browser built for the modern web',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}