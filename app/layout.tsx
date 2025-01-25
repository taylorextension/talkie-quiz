import './globals.css'
import { geist, geistMono } from './fonts'
import Hotjar from '@hotjar/browser';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  Hotjar.init(5280845, 6)

  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
