import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata = {
  title: 'Saed Hathif M — Full-Stack Developer & UI/UX Enthusiast',
  description:
    'Portfolio of Saed Hathif M — Full-Stack Developer, UI/UX Enthusiast, and Entrepreneur. Building digital experiences with simplicity.',
  keywords: [
    'Saed Hathif M',
    'Full-Stack Developer',
    'UI/UX',
    'Portfolio',
    'Next.js',
    'React',
    'Coimbatore Institute of Technology',
  ],
  authors: [{ name: 'Saed Hathif M' }],
  openGraph: {
    title: 'Saed Hathif M — Portfolio',
    description: 'Full-Stack Developer · UI/UX Enthusiast · Building digital experiences with simplicity.',
    type: 'website',
  },
}

export const viewport = {
  themeColor: '#000000',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased bg-black text-white selection:bg-white selection:text-black">
        {children}
      </body>
    </html>
  )
}
