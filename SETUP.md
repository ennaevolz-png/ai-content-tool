# 🚀 爆款文案生成器 - 从零到赚钱指南

## 第一步：获取 API Key（5分钟）

1. 打开 https://platform.deepseek.com/
2. 注册账号（用手机号即可）
3. 进入「API Keys」页面，点击「创建 API Key」
4. 复制 key，填到 `.env.local` 文件中：
   ```
   DEEPSEEK_API_KEY=sk-xxxxxxxxxxxxx
   ```
5. 新用户送 **500万 tokens**，够生成几千篇文案，完全免费！

## 第二步：本地运行测试

```bash
cd ai-content-tool
npm install
npm run dev
```
打开 http://localhost:3000 测试效果。

## 第三步：免费部署上线（10分钟）

### 方案A：Vercel（推荐，国外服务器）
1. 把代码推送到 GitHub
2. 打开 vercel.com，用 GitHub 登录
3. 点击 Import → 选择你的仓库
4. 在 Environment Variables 中添加：`DEEPSEEK_API_KEY` = 你的key
5. 点击 Deploy，2分钟上线！
6. 获得免费域名：xxx.vercel.app

### 方案B：Cloudflare Pages（国内访问稍快）
1. 同上推送代码到 GitHub
2. 打开 pages.cloudflare.com
3. 连接仓库并部署
4. 需要配置 Workers 来处理 API 路由

## 第四步：推广赚钱 💰

### 免费推广渠道：
1. **小红书** - 用工具生成自己的文案发笔记，文末附工具链接
2. **抖音** - 拍使用教程，评论区引导
3. **微信群/朋友圈** - 转发给做自媒体的朋友
4. **知乎** - 回答"怎么写文案"类问题，推荐工具
5. **ProductHunt** - 发布产品（英文受众）

### 变现方式（逐步升级）：
- 🆓 **阶段1**：完全免费，积累用户（你现在在这里）
- 💰 **阶段2**：接入广告（Google AdSense / 百度联盟）
- 💎 **阶段3**：会员制（¥29/月无限用，¥199/年）
- 🏢 **阶段4**：企业定制（¥999/次深度定制）

## 第五步：接外包搞快钱（并行）

趁产品积累用户的同时，去这些平台接单：

### 国内：
- **闲鱼**：搜"文案代写"，发布服务
- **猪八戒**：注册服务商，接文案/写作类订单
- **小红书**：自己发笔记接单

### 国外（赚美金）：
- **Upwork**：搜 content writing / copywriting
- **Fiverr**：发布 gig，卖文案服务

**接单话术模板：**
> "专业AI辅助文案撰写，小红书/朋友圈/公众号全覆盖。
> 手工+AI双重打磨，不是纯AI生成的低质内容。
> ¥50/篇，3篇起 ¥120。不满意免费改到满意为止。"

---

## 需要我帮忙？随时说！
