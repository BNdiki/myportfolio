import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Brian N. Njenga | Cybersecurity & AI/ML Security Researcher',
  description: 'PhD student in Secure Embedded Systems at Morgan State University, researching federated learning security, adversarial machine learning, and IoT and avionics intrusion detection',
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
