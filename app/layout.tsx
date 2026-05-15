import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import { Lora } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { BooksProvider } from '@/lib/books-context'
import './globals.css'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
})

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-serif',
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: '북노트 — 나의 독서 기록',
  description: '읽은 책, 별점, 메모를 저장하는 개인 독서 노트',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" className={`${geist.variable} ${lora.variable} bg-background`}>
      <body className="font-sans antialiased">
        <BooksProvider>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </BooksProvider>
      </body>
    </html>
  )
}
