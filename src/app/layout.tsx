import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '爆款文案生成器 - AI智能写作助手 | 小红书·朋友圈·公众号一键生成',
  description: '免费AI文案生成器，支持小红书、朋友圈、公众号、抖音等多平台爆款文案一键生成。基于DeepSeek大模型，3秒出稿，转化率翻倍。',
  keywords: 'AI文案生成器,小红书文案,朋友圈文案,公众号写作,抖音文案,AI写作助手,爆款文案',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-gray-950">
        {/* 顶部导航 */}
        <nav className="fixed top-0 w-full z-50 bg-gray-950/80 backdrop-blur-xl border-b border-white/5">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2 font-bold text-xl">
              <span className="text-2xl">🔥</span>
              <span className="gradient-text">爆款文案生成器</span>
            </a>
            <div className="flex items-center gap-4">
              <a href="/generator" className="gradient-btn px-5 py-2 text-sm">
                开始创作 ✨
              </a>
            </div>
          </div>
        </nav>
        <div className="pt-16">{children}</div>
      </body>
    </html>
  )
}
