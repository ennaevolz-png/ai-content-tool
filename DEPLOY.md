# 🚀 免费部署上线指南

## 准备：获取 DeepSeek API Key（必须先做）

1. 打开 https://platform.deepseek.com/
2. 手机号注册（中国手机号直接注册）
3. 进入左侧「API Keys」→ 创建 API Key
4. **新用户免费送 500万 tokens！够生成几千篇文案**
5. 复制 key，像这样：`sk-xxxxxxxxxxxxxxxx`
6. 打开项目中的 `.env.local` 文件，替换：
   ```
   DEEPSEEK_API_KEY=sk-你的真实key
   ```

## 部署方式一：Vercel（最推荐，完全免费）

### 步骤1：推送代码到 GitHub
```bash
# 在项目目录打开终端，执行：
git init
git add .
git commit -m "AI文案生成器第一版"
# 在 github.com 创建新仓库，然后：
git remote add origin https://github.com/你的用户名/ai-content-tool.git
git push -u origin main
```

### 步骤2：Vercel 部署
1. 打开 https://vercel.com
2. 点「Sign Up」→ 用 GitHub 账号登录
3. 点「New Project」→ 选择 ai-content-tool 仓库
4. **重要！** 展开 Environment Variables，添加：
   - Name: `DEEPSEEK_API_KEY`
   - Value: `sk-你的key`
5. 点「Deploy」，等2分钟
6. 部署完成！获得免费域名：`xxx.vercel.app`

### 步骤3：绑定自定义域名（可选，¥50/年）
1. 在阿里云/腾讯云买个域名（约¥50/年）
2. Vercel → Settings → Domains → 添加域名
3. 按提示配置 DNS 解析
4. 免费 SSL 证书自动配置

---

## 部署方式二：Cloudflare Pages（国内访问更快）

1. 同上，先把代码推送到 GitHub
2. 打开 https://pages.cloudflare.com
3. 连接 GitHub → 选择仓库
4. Framework preset: Next.js
5. 环境变量添加 `DEEPSEEK_API_KEY`
6. 部署后会得到 `xxx.pages.dev` 域名

**注意：** Cloudflare Pages 对 Next.js API Routes 支持有限，如果 API 不工作，需要额外配置 Cloudflare Workers。

---

## 部署方式三：Railway（备选）

1. 打开 https://railway.app
2. GitHub 登录 → New Project → Deploy from GitHub repo
3. 添加环境变量 `DEEPSEEK_API_KEY`
4. 自动部署，获得 `xxx.railway.app` 域名

---

## 部署后验证

1. 打开你的域名
2. 点击「开始创作」
3. 输入一个主题，点生成
4. 如果看到 AI 生成的文案 → 🎉 成功！

---

## 常见问题

**Q: DeepSeek 注册要钱吗？**
A: 不要。新用户免费送 500万 tokens，个人用和初期运营完全够。

**Q: Vercel 收费吗？**
A: Hobby 计划完全免费。每月 100GB 带宽，足够几千用户使用。等用户多了再考虑升级。

**Q: 国内访问 Vercel 慢怎么办？**
A: 1) 用 Cloudflare Pages 2) 或者绑个国内 CDN 3) 其实慢不了多少，内容型网站可以接受

**Q: 怎么收款？**
A: 初期用微信/支付宝个人收款码就行。后面量大了注册个体工商户开通微信支付商户。

**Q: 生成一次文案成本多少？**
A: DeepSeek 约 ¥0.001/次（几乎免费）。一天生成 1000 次才花 ¥1。
