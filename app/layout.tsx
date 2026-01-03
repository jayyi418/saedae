import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '세대잇다 - 전통 장인 & 크리에이터 매칭 플랫폼',
  description: '전통 기술 장인과 현대 크리에이터를 데이터 기반으로 연결하는 플랫폼',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className="font-sans">{children}</body>
    </html>
  )
}


