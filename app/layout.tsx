import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Restaurant Health Permit Tracker',
  description: 'Automate health permit renewals, get inspection reminders, and stay compliant — all in one place.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b9715d6f-8eb8-4167-a086-d08f1e1167f6"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
