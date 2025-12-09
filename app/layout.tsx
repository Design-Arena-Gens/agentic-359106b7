import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Interactive Experience',
  description: 'An engaging interactive web application',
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
