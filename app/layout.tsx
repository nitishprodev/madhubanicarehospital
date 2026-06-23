import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Madhubani Care Hospital – Affordable 24/7 Healthcare in Madhubani, Bihar',
  description:
    'Madhubani Care Hospital – Open 24 hours, affordable fees, expert gynaecology. Rated 4.7/5 by patients. Located at Laheriya Ganj, Madhubani, Bihar.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
