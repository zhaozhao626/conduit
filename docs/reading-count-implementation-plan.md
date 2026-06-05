# 文章列表阅读量字段实现计划

## 需求概述
在文章列表（ArticlesPreview）中添加阅读量字段的显示，只在前端显示假数据（基于slug生成固定数字，无需后端修改）。

## 实现方案

### 1. 创建工具函数
**文件**: `frontend/src/helpers/generateViewCount.js`

**功能**: 基于slug字符串生成确定性的假阅读量数字

**实现逻辑**:
- 使用简单的字符串哈希算法（如djb2）
- 将slug转换为一个正整数
- 确保同一slug每次调用结果一致
- 返回值范围：10-9999

**示例代码**:
```javascript
export default function generateViewCount(slug) {
  if (!slug) return 0;
  
  // djb2 hash algorithm
  let hash = 5381;
  for (let i = 0; i < slug.length; i++) {
    hash = ((hash << 5) + hash) + slug.charCodeAt(i);
    hash = hash & hash; // Convert to 32bit integer
  }
  
  // Ensure positive number and map to range 10-9999
  return Math.abs(hash % 9990) + 10;
}
```

### 2. 创建测试文件
**文件**: `frontend/src/helpers/generateViewCount.test.js`

**测试用例**:
1. 相同slug返回相同数字（确定性）
2. 不同slug返回不同数字（分布性）
3. 返回值为正整数且在合理范围内
4. 空字符串或undefined不崩溃

### 3. 修改ArticlesPreview组件
**文件**: `frontend/src/components/ArticlesPreview/ArticlesPreview.jsx`

**修改内容**:
1. 导入generateViewCount函数
2. 在preview-link区域内添加阅读量显示
3. 使用ion-eye图标和计数显示模式

**插入位置**: `<span>Read more...</span>` 之后、`<ArticleTags>` 之前

**显示格式**: `<span className="views-count"><i className="ion-eye"></i> {generateViewCount(article.slug)}</span>`

### 4. 添加样式
**文件**: `frontend/src/styles.css`

**新增样式**:
```css
.views-count {
  color: var(--text-light);
  font-size: 0.8rem;
  display: inline-block;
  margin-right: 1rem;
}

.views-count i {
  margin-right: 0.25rem;
}
```

## 验证计划

### 单元测试
- 运行 `npx vitest run frontend/src/helpers/generateViewCount.test.js`
- 确保所有测试用例通过

### 集成测试
- 运行 `npx vitest run` 确保没有回归问题
- 检查文章列表页面是否正确显示阅读量

### 构建验证
- 运行 `cd frontend && npm run build` 确保构建成功

## 风险与约束

### 约束
- 不得修改后端代码
- 只在前端实现假数据
- 阅读量基于slug确定性生成

### 风险
- 项目使用Ionicons 2.0.1，需确认ion-eye图标存在（已确认可用）
- 阅读量显示位置需与现有article-preview布局协调
- styles.css顶部注释列出了所有已使用class，如新增class需同步更新该注释

## 实现步骤

1. **创建工具函数** (generateViewCount.js)
2. **创建测试文件** (generateViewCount.test.js)
3. **修改ArticlesPreview组件** (ArticlesPreview.jsx)
4. **添加样式** (styles.css)
5. **运行测试验证**
6. **构建验证**

## 预期结果

- 文章列表每篇文章显示阅读量
- 阅读量基于slug确定性生成，同一文章始终显示相同数字
- 显示格式：眼睛图标 + 数字
- 样式与现有设计语言一致
- 所有测试通过，构建成功