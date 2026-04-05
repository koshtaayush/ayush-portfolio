import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ayush Koshta — Staff Frontend Engineer',
  description: 'Staff-level frontend engineering for startups that need production-grade systems. Micro-frontends, AI agents, design systems, Core Web Vitals.',
  openGraph: {
    title: 'Ayush Koshta — Staff Frontend Engineer',
    description: 'Frontend architecture, AI tools, performance optimization for ambitious startups.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');if(t)document.documentElement.setAttribute('data-theme',t);}catch(e){}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
