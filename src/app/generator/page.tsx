'use client'

import { useState, useRef } from 'react'

const TEMPLATES = [
  {
    id: 'xiaohongshu',
    name: '小红书',
    icon: '📕',
    styles: ['种草推荐', '好物测评', '探店打卡', '教程攻略', 'vlog日常'],
    defaultPrompt: '你是一个小红书爆款文案专家。请根据以下信息生成一篇小红书笔记：\n- 标题要吸睛，带emoji，20字以内\n- 正文带分段和emoji，口语化，像真实分享\n- 结尾带3-5个热门话题标签 #\n- 语气：真诚、有感染力',
  },
  {
    id: 'wechat',
    name: '朋友圈',
    icon: '💬',
    styles: ['产品推广', '日常分享', '客户见证', '知识输出', '活动预告'],
    defaultPrompt: '你是一个朋友圈营销文案专家。请根据以下信息生成一条朋友圈：\n- 3-5行即可，简洁有力\n- 自然不做作，像朋友分享\n- 带适当的emoji\n- 有互动引导（提问/求赞/评论区见）',
  },
  {
    id: 'gzh',
    name: '公众号',
    icon: '📰',
    styles: ['深度干货', '热点评论', '人物故事', '产品软文', '清单合集'],
    defaultPrompt: '你是一个公众号深度内容创作专家。请根据以下信息生成一篇公众号文章大纲+开头：\n- 标题要有吸引力，制造好奇或痛点\n- 开头hook要抓人，3秒内让人想继续读\n- 列出3-5个小标题/分论点\n- 结尾有总结+关注引导\n- 全文风格专业但不枯燥',
  },
  {
    id: 'douyin',
    name: '抖音',
    icon: '🎵',
    styles: ['口播脚本', '带货话术', '剧情段子', '知识科普', 'Vlog解说'],
    defaultPrompt: '你是一个抖音短视频脚本专家。请根据以下信息生成一个短视频脚本：\n- 前3秒钩子（吸引停留）\n- 中间内容分点（每点一句话）\n- 结尾引导互动（点赞关注评论）\n- 标注画面建议和时长\n- 语言口语化、有节奏感',
  },
]

export default function GeneratorPage() {
  const [platform, setPlatform] = useState(TEMPLATES[0])
  const [style, setStyle] = useState(platform.styles[0])
  const [topic, setTopic] = useState('')
  const [keywords, setKeywords] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const resultRef = useRef<HTMLDivElement>(null)

  const handlePlatformChange = (t: typeof TEMPLATES[0]) => {
    setPlatform(t)
    setStyle(t.styles[0])
  }

  const handleGenerate = async () => {
    if (!topic.trim()) return

    setLoading(true)
    setResult('')

    try {
      const prompt = `${platform.defaultPrompt}\n\n主题：${topic}\n关键词：${keywords || '无'}\n风格：${style}\n\n请直接输出文案内容：`

      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || '生成失败')
      }

      const data = await res.json()
      setResult(data.content)
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth' }), 100)
    } catch (err: any) {
      alert('生成失败：' + err.message + '\n\n请检查 API Key 是否配置正确（复制 .env.local.example 为 .env.local 并填入你的 API Key）')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 md:py-16">
      {/* 页面标题 */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-3">✍️ AI 文案创作工坊</h1>
        <p className="text-white/50">选择平台 → 输入主题 → 一键生成爆款文案</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 左侧：配置面板 */}
        <div className="lg:col-span-1 space-y-6">
          {/* 平台选择 */}
          <div className="glass-card p-5">
            <label className="text-sm text-white/50 mb-3 block">选择平台</label>
            <div className="grid grid-cols-2 gap-2">
              {TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => handlePlatformChange(t)}
                  className={`p-3 rounded-xl text-sm font-medium transition-all ${
                    platform.id === t.id
                      ? 'bg-purple-500/20 border border-purple-500/50 text-white'
                      : 'bg-white/5 border border-white/5 text-white/50 hover:bg-white/10'
                  }`}
                >
                  {t.icon} {t.name}
                </button>
              ))}
            </div>
          </div>

          {/* 风格选择 */}
          <div className="glass-card p-5">
            <label className="text-sm text-white/50 mb-3 block">文案风格</label>
            <div className="flex flex-wrap gap-2">
              {platform.styles.map((s) => (
                <button
                  key={s}
                  onClick={() => setStyle(s)}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                    style === s
                      ? 'bg-pink-500/20 border border-pink-500/50 text-pink-300'
                      : 'bg-white/5 border border-white/5 text-white/50 hover:bg-white/10'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* 使用提示 */}
          <div className="glass-card p-5 text-sm">
            <p className="text-white/40 mb-2">💡 使用技巧</p>
            <ul className="text-white/50 space-y-1.5 list-disc list-inside">
              <li>主题越具体，效果越好</li>
              <li>加上产品关键词提高相关性</li>
              <li>不满意可以修改后重新生成</li>
              <li>每天免费生成 50 次</li>
            </ul>
          </div>
        </div>

        {/* 右侧：输入 + 输出 */}
        <div className="lg:col-span-2 space-y-6">
          {/* 输入区 */}
          <div className="glass-card p-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm text-white/50 mb-2 block">
                  主题 <span className="text-pink-400">*</span>
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="例如：敏感肌适用的防晒霜推荐"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-purple-500/50 transition-all"
                  onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                />
              </div>
              <div>
                <label className="text-sm text-white/50 mb-2 block">关键词（可选）</label>
                <input
                  type="text"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  placeholder="产品名、品牌、卖点等，用逗号分隔"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-purple-500/50 transition-all"
                  onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                />
              </div>
              <button
                onClick={handleGenerate}
                disabled={loading || !topic.trim()}
                className="gradient-btn w-full py-3.5 text-base disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    AI 正在创作中...
                  </span>
                ) : (
                  '🚀 生成爆款文案'
                )}
              </button>
            </div>
          </div>

          {/* 输出区 */}
          {(result || loading) && (
            <div ref={resultRef} className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg">
                  {platform.icon} {platform.name} · {style}
                </h3>
                {result && (
                  <button
                    onClick={handleCopy}
                    className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      copied
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                        : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    {copied ? '✅ 已复制' : '📋 复制文案'}
                  </button>
                )}
              </div>

              {loading && !result && (
                <div className="space-y-3 animate-pulse">
                  <div className="h-4 bg-white/10 rounded w-3/4" />
                  <div className="h-4 bg-white/10 rounded w-full" />
                  <div className="h-4 bg-white/10 rounded w-2/3" />
                  <div className="h-4 bg-white/10 rounded w-5/6" />
                  <div className="h-4 bg-white/10 rounded w-1/2" />
                </div>
              )}

              {result && (
                <div className="bg-black/30 rounded-xl p-5 whitespace-pre-wrap text-white/90 leading-relaxed text-sm md:text-base max-h-96 overflow-y-auto">
                  {result}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
