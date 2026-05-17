import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'YouTube Shorts Optimizer — Maximize Your Reach',
  description: 'Analyze Shorts performance, find optimal posting times, track trending audio and hashtags, and A/B test thumbnails to grow your channel faster.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d2f0d6ee-b133-4dad-8ae7-eb6090cb55a5"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
