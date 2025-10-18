import type { Metadata } from 'next'
import './globals.css'
import { Inter, Poppins } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const poppins = Poppins({ subsets: ['latin'], weight: ['400','600','700'], variable: '--font-poppins' })

export const metadata: Metadata = {
  title: 'Voxia — Master Real Conversations',
  description: 'Learn faster and speak smarter with AI-powered practice.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} bg-midnight text-white min-h-screen`}>
        <div className="max-w-7xl mx-auto px-4">
          {children}
        </div>
      </body>
    </html>
  )
}
