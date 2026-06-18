# 评论点赞功能交付报告

## 原始需求
为评论系统增加幂等点赞功能：Comment 增加 likeCount，并设计幂等点赞机制。

## 变更文件

### 后端 (8 modified + 2 new)

| 文件 | 操作 | 说明 |
|------|------|------|
| `backend/models/Comment.js` | modified | 新增 `belongsToMany(User, { through: "CommentLikes" })` 关联 |
| `backend/models/User.js` | modified | 新增 `belongsToMany(Comment, { through: "CommentLikes", as: "likedComments" })` 关联 |
| `backend/helper/helpers.js` | modified | 新增 `appendCommentLikes` 函数，复用 `appendFavorites` 模式 |
| `backend/helper/helpers.test.js` | modified | 新增 3 个 `appendCommentLikes` 单元测试 |
| `backend/controllers/comments.js` | modified | `allComments` 追加 like 数据 + 新增 `commentLikeToggler` 控制器 |
| `backend/routes/articles/comments.js` | modified | 新增 POST/DELETE `/:slug/comments/:commentId/like` 路由 |

### 前端 (3 modified + 5 new)

| 文件 | 操作 | 说明 |
|------|------|------|
| `frontend/src/services/toggleCommentLike.js` | created | 点赞/取消点赞 API 调用（复用 toggleFav 模式） |
| `frontend/src/services/toggleCommentLike.test.js` | created | 2 个 vitest 测试：POST/DELETE 请求验证 |
| `frontend/src/services/getComments.js` | modified | 函数签名增加 `headers` 参数 |
| `frontend/src/components/LikeButton/LikeButton.jsx` | created | 点赞按钮组件（复用 FavButton 模式） |
| `frontend/src/components/LikeButton/index.js` | created | 导出入口 |
| `frontend/src/components/LikeButton/LikeButton.test.jsx` | created | 3 个组件测试（因缺少 jsdom 未能运行） |
| `frontend/src/components/CommentList/CommentList.jsx` | modified | 集成 LikeButton，传递 headers 给 getComments |

## 设计要点

### 幂等机制
- **POST** `/api/articles/:slug/comments/:commentId/like` → `comment.addUser(loggedUser)`
- **DELETE** `/api/articles/:slug/comments/:commentId/like` → `comment.removeUser(loggedUser)`
- Sequelize `belongsToMany` 的 `addUser`/`removeUser` 天然幂等：重复添加不会报错，重复删除同样不会。

### CommentLikes Junction Table
- 通过 Sequelize `belongsToMany` 自动创建 `CommentLikes` 中间表
- 无额外 timestamps，仅存储 Comment-User 映射

## 验证结果

### 后端单元测试
```
PASS helper/helpers.test.js
  ✓ Slugify (6 tests)
  ✓ appendCommentLikes (3 tests)
  Tests: 9 passed, 9 total
```

### 前端服务测试
```
✓ toggleCommentLike > sends POST when not liked
✓ toggleCommentLike > sends DELETE when already liked
Tests: 2 passed, 2 total
```

### 前端组件测试
```
× LikeButton > renders like count → document is not defined
× LikeButton > applies active class when liked → document is not defined
× LikeButton > does not apply active class when not liked → document is not defined
Tests: 3 failed (pre-existing jsdom missing issue)
```
**说明**: 项目未安装 `jsdom` 或 `happy-dom`，所有 React 组件测试（包括已有的 `ProfileAbout.test.jsx`）均因同一原因失败。这是项目预存基础设施问题。

### 前端 Build
```
✓ 195 modules transformed
✓ built in 2.05s
```

## Quality Gates

| Gate | 状态 | 证据 |
|------|------|------|
| unit_or_focused_tests (backend) | ✅ passed | 9/9 passed |
| unit_or_focused_tests (frontend service) | ✅ passed | 2/2 passed |
| unit_or_focused_tests (frontend component) | ⚠️ blocked | 缺少 jsdom 环境（项目预存问题） |
| frontend_build | ✅ passed | vite build 成功 |
| lint_or_static_check | ❌ missing | 项目无 lint 命令 |

## Test Gaps

1. **LikeButton 组件渲染测试**：项目未安装 jsdom/happy-dom，React 组件测试无法运行。需安装 `jsdom` 并在 vite.config.js 中配置 `test.environment: 'jsdom'`。
2. **集成测试**：未包含端到端点赞流程集成测试（需运行中的数据库实例）。
