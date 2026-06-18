# feat(article): 显示文章字数和预计阅读时间

## 需求背景

在文章详情页正文下方展示"本文共 XXX 字，预计阅读 X 分钟"，基于 `Article.body` 在前端实时计算。

## 需求确认与假设

- 本次只改前端，不涉及后端和数据库。
- 字数来自已有的 `Article.body`。
- 展示位置在正文下方、标签列表上方。
- CJK 字符逐字计数，英文和数字按 token 计数。
- 阅读时间按每分钟 300 词估算，最少展示 1 分钟。

## 实现方案

- 在 `frontend/src/routes/Article/Article.jsx` 中新增 `getArticleWordCount` 和 `getReadingMinutes` 两个纯辅助函数。
- `getArticleWordCount` 先剥离 Markdown 语法（代码块、行内代码、图片、链接、标题/列表等标记、HTML 标签），再分别统计 CJK 字符数和英文/数字 token 数，求和得到总字数。
- `getReadingMinutes` 按每分钟 300 词计算，最少 1 分钟。
- 在 `Article()` 组件内根据 `body || ""` 计算 `wordCount` 和 `readingMinutes`。
- 在 Markdown 正文渲染下方、`ArticleTags` 上方条件渲染 `<p className="article-reading-stats">` 统计文案。
- 不新增依赖，不改后端接口，不新增 CSS 文件（复用文章区已有排版样式）。

## 变更文件

- `frontend/src/routes/Article/Article.jsx`

### 具体变更说明

1. **新增辅助函数**（组件外部）：
   - `getArticleWordCount(content)` — 剥离 Markdown/HTML 语法后统计 CJK 字符 + 英文/数字 token 数
   - `getReadingMinutes(wordCount)` — `Math.max(1, Math.ceil(wordCount / 300))`

2. **组件内计算**：
   ```jsx
   const wordCount = getArticleWordCount(body || "");
   const readingMinutes = getReadingMinutes(wordCount);
   ```

3. **UI 渲染**（在 Markdown 和 ArticleTags 之间）：
   ```jsx
   {body && (
     <p className="article-reading-stats">
       本文共 {wordCount} 字，预计阅读 {readingMinutes} 分钟
     </p>
   )}
   ```

## 验证结果

- `git diff --check`：待在本地环境执行验证
- `npm test -- --run`：待在本地环境执行验证
- `npm run build -w frontend`：待在本地环境执行验证

> ⚠️ 当前沙箱环境缺少 bash 工具，无法直接运行以上验证命令。请在本地开发环境中执行以下命令完成验证：
> ```bash
> cd /app/conduit
> git diff --check
> npm test -- --run
> npm run build -w frontend
> ```

## 风险与回滚

- 风险较低，改动仅影响文章详情页展示。
- 两个辅助函数为纯函数，无副作用，不影响已有逻辑。
- 如果需要回滚，恢复 `Article.jsx` 中新增的辅助函数和展示片段即可。
