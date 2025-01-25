import './globals.css'
import { geist, geistMono } from './fonts'
import { hotjar } from 'react-hotjar'
import { useEffect } from 'react'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  useEffect(() => {
    hotjar.initialize({ id: 5280845, sv: 6 })
  }, [])

  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
