import { NextRequest, NextResponse } from 'next/server'

// 简单的内存限流
const rateMap = new Map<string, { count: number; resetAt: number }>()
const DAILY_LIMIT = 50

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const entry = rateMap.get(ip)
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + 24 * 60 * 60 * 1000 })
    return true
  }
  if (entry.count >= DAILY_LIMIT) return false
  entry.count++
  return true
}

export async function POST(request: NextRequest) {
  try {
    // 限流检查
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: '今日免费额度已用完（50次/天），请明天再来或联系升级会员' },
        { status: 429 }
      )
    }

    const { prompt } = await request.json()
    if (!prompt) {
      return NextResponse.json({ error: '请提供 prompt' }, { status: 400 })
    }

    // 使用 DeepSeek API（国内可直接访问，价格仅为 OpenAI 的 1/10）
    const apiKey = process.env.DEEPSEEK_API_KEY
    const baseUrl = process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com'

    if (!apiKey) {
      return NextResponse.json(
        { error: '服务未配置 API Key。请设置 DEEPSEEK_API_KEY 环境变量。' },
        { status: 500 }
      )
    }

    const response = await fetch(`${baseUrl}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: '你是一个专业的中文文案创作助手。你生成的文案接地气、有网感、转化率高。' },
          { role: 'user', content: prompt },
        ],
        temperature: 0.8,
        max_tokens: 2048,
      }),
    })

    if (!response.ok) {
      const errText = await response.text()
      console.error('DeepSeek API error:', response.status, errText)
      return NextResponse.json(
        { error: `AI 服务调用失败 (${response.status})，请稍后重试` },
        { status: 502 }
      )
    }

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content || '生成失败，请重试'

    return NextResponse.json({ content })
  } catch (error: any) {
    console.error('Generate error:', error)
    return NextResponse.json(
      { error: '服务器内部错误，请稍后重试' },
      { status: 500 }
    )
  }
}
