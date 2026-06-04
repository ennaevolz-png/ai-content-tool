'use client'

import { useState } from 'react'
import Link from 'next/link'

const platforms = [
  { name: '小红书', icon: '📕', desc: '种草文案·好物分享·探店笔记', color: 'from-rose-400 to-pink-500' },
  { name: '朋友圈', icon: '💬', desc: '日常分享·产品推广·个人IP', color: 'from-green-400 to-emerald-500' },
  { name: '公众号', icon: '📰', desc: '深度长文·行业分析·品牌故事', color: 'from-blue-400 to-cyan-500' },
  { name: '抖音', icon: '🎵', desc: '短视频脚本·口播文案·带货话术', color: 'from-purple-400 to-violet-500' },
]

const features = [
  { icon: '⚡', title: '3秒出稿', desc: '输入关键词，AI 秒级生成多篇高质量文案' },
  { icon: '🎯', title: '多平台适配', desc: '针对小红书/抖音/公众号等平台算法优化' },
  { icon: '🔄', title: '无限改写', desc: '不满意就换，一键生成新版本，找到最合适的' },
  { icon: '📊', title: '爆款公式', desc: '内置100+爆款模板，踩在巨人的肩膀上创作' },
  { icon: '💎', title: '完全免费', desc: '基础版永久免费，每天可生成数十篇文案' },
  { icon: '🔒', title: '数据安全', desc: '不存储你的文案数据，隐私绝对安全' },
]

const testimonials = [
  { text: '以前写一篇小红书笔记要1小时，现在3分钟搞定，而且互动量还翻倍了！', author: '美妆博主 @小仙女', emoji: '🧴' },
  { text: '做微商每天要发几十条朋友圈，这个工具直接救了我的命。', author: '电商创业者 李总', emoji: '🛍️' },
  { text: '公众号周更压力太大了，有了AI助手，质量不降反升，读者涨了30%。', author: '自媒体人 老王', emoji: '✍️' },
]

export default function HomePage() {
  const [currentPlatform, setCurrentPlatform] = useState(0)

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden px-4 py-20 md:py-32">
        {/* 背景光效 */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm mb-8 animate-pulse-slow">
            <span className="w-2 h-2 bg-green-400 rounded-full" />
            已有 12,800+ 创作者在用 AI 写文案
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
            不会写文案？
            <br />
            <span className="gradient-text">AI 帮你3秒出爆款</span>
          </h1>

          <p className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed">
            输入你的产品和想法，AI 自动生成小红书种草、朋友圈推广、公众号长文等
            <br className="hidden md:block" />
            覆盖4大平台，内置爆款公式，让你的文案转化率翻倍
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link href="/generator" className="gradient-btn px-8 py-4 text-lg w-full sm:w-auto text-center">
              免费开始创作 🚀
            </Link>
            <a href="#demo" className="px-8 py-4 text-lg border border-white/20 rounded-xl hover:bg-white/5 transition-all w-full sm:w-auto text-center">
              看效果 →
            </a>
          </div>

          {/* 平台标签 */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {platforms.map((p, i) => (
              <button
                key={p.name}
                onClick={() => setCurrentPlatform(i)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  i === currentPlatform
                    ? 'bg-white/15 border border-white/30 text-white'
                    : 'bg-white/5 border border-white/5 text-white/50 hover:text-white/80'
                }`}
              >
                {p.icon} {p.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 支持平台 */}
      <section className="px-4 py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">支持主流内容平台</h2>
        <p className="text-white/50 text-center mb-12">一个工具，搞定所有平台的文案创作</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {platforms.map((p) => (
            <Link key={p.name} href="/generator" className="glass-card p-6 hover:bg-white/10 transition-all group cursor-pointer block">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
                {p.icon}
              </div>
              <h3 className="font-bold text-lg mb-2">{p.name}</h3>
              <p className="text-white/50 text-sm">{p.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 功能特性 */}
      <section className="px-4 py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">为什么选我们？</h2>
        <p className="text-white/50 text-center mb-12">不只是生成文字，更是帮你理解爆款的逻辑</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f) => (
            <div key={f.title} className="glass-card p-6 hover:bg-white/10 transition-all">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-white/50 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 使用场景 */}
      <section id="demo" className="px-4 py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">真实用户怎么说</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.author} className="glass-card p-6 relative">
              <div className="text-4xl absolute -top-5 -left-2 opacity-20">{t.emoji}</div>
              <p className="text-white/80 mb-4 leading-relaxed">"{t.text}"</p>
              <p className="text-white/40 text-sm">— {t.author}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="max-w-3xl mx-auto text-center glass-card p-12 glow relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">准备好让 AI 帮你写文案了吗？</h2>
            <p className="text-white/60 mb-8 text-lg">免费开始，无需付费。每天数十次免费生成额度。</p>
            <Link href="/generator" className="gradient-btn px-10 py-4 text-lg inline-block">
              立即免费使用 🔥
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 px-4 py-8 text-center text-white/30 text-sm">
        <p>© 2025 爆款文案生成器 | AI Content Generator | 让创作更简单</p>
      </footer>
    </main>
  )
}
