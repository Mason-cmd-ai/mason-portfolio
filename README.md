# Mason · Digital Business & AI — Personal Brand Portfolio

个人品牌网站，定位为"企业数字化与AI应用解决方案实践者"。这是一个纯静态网站，可直接部署至 GitHub Pages。

## 技术栈

- **HTML5** — 语义化单页结构
- **CSS3** — 原生样式，无框架依赖，暗/亮主题交替布局
- **Vanilla JavaScript** — 仅用于导航、滚动监听和淡入动画，无任何第三方库

## 颜色系统

| 用途 | 色值 |
|------|------|
| 品牌主色（深海军蓝） | `#101A2B` |
| 辅助深蓝灰 | `#192B43` |
| 科技青绿（强调色） | `#6DE0D0` |
| 浅冰蓝 | `#9FC7FF` |
| 雾白色背景 | `#F5F7FA` |
| 纯白卡片 | `#FFFFFF` |

## 文件结构

```
├── index.html        # 单页 HTML，含所有模块
├── styles.css        # 完整样式表，含响应式断点
├── script.js         # 交互逻辑：导航切换、滚动监听、淡入动画
├── README.md         # 部署与修改说明（本文件）
└── assets/
    ├── cases/        # 案例集 PDF（供作品卡片链接）
    │   ├── delivery-product-cases.pdf   # 项目交付与产品实践案例集
    │   └── business-diagnosis-cases.pdf # 业务诊断与解决方案设计案例集
    └── certs/        # 证书图片（关于我·案例与证书资料卡片）
        ├── pmp.jpg      # PMP 项目管理专业人士认证
        ├── ipp.jpg      # 国际绩效改进师（IPP）证书
        └── degree.png   # 硕士毕业证书
```

## 本地预览

无需构建工具，直接在浏览器中打开：

```bash
# Windows PowerShell
Start-Process index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

或使用任意本地服务器：

```bash
npx serve .
# 或
python -m http.server 8000
```

## GitHub Pages 部署步骤

### 方式一：GitHub 仓库直接部署（推荐）

1. 在 GitHub 创建新仓库，例如 `mason-portfolio`
2. 将本项目所有文件推送到仓库：
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/[your-username]/[repo-name].git
   git push -u origin main
   ```
3. 进入仓库 → Settings → Pages
4. Source 选择 `Deploy from a branch`，Branch 选 `main`，Folder 选 `/ (root)`
5. 点击 Save，等待约 1–2 分钟，访问 `https://[your-username].github.io/[repo-name]`

### 方式二：GitHub CLI 快速部署

```bash
gh repo create mason-portfolio --public --source=. --push
gh pages enable --source .
```

## 域名绑定

1. 在 Settings → Pages → Custom domain 中输入你的域名（如 `mason.dev`）
2. 在你的 DNS 服务商处添加 CNAME 记录：
   ```
   CNAME  mason.dev  →  [your-username].github.io.
   ```
3. 等待 DNS 生效后，GitHub 会自动签发 HTTPS 证书

## 内容修改指南

### 替换联系信息占位符

在 `script.js` 的顶部找到 `CONTACT` 对象，替换为真实信息：

```js
var CONTACT = {
  email: 'your-real-email@example.com',
  github: 'https://github.com/your-real-username',
  wechat: 'your-wechat-id',
};
```

同时更新 `index.html` 中所有 `[your-xxx]` 占位文本。

### 添加项目详情页面

按照建议的结构，可在后续扩展：

```
/projects/
  └── xunji-assistant.html     # 寻迹助手详情页
/insights/
  └── need-vs-market.html      # 需求不等于市场文章
/lab/
  └── ai-customer-service.html  # AI客服方案实验记录
```

每个新页面只需复制 `index.html` 结构并替换 `<main>` 内的内容即可。

### 更新 Open Graph 图片

在 `index.html` 的 `<head>` 中找到：
```html
<meta property="og:image" content="" />
```
填入你的 OG 图片 URL（建议使用 1200×630px 尺寸）。

### 修改个人介绍文字

搜索以下 section id 对应的内容进行编辑：

- `#positioning` — 专业定位段落
- `#about` — 关于我段落
- `#works` 下的各 `<article class="work-card">` — 项目描述

## SEO 基础配置

已在 `<head>` 中包含：

- `meta description` — 搜索引擎摘要
- `og:title / og:description / og:type` — 社交分享卡片
- 语义化标签：`<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`
- 合理的 H1/H2 层级结构
- 图片/图标的 `aria-hidden` 标注和按钮的 `aria-label`

## 响应式断点

| 设备类型 | 断点 |
|----------|------|
| 桌面端 | ≥ 1024px（多列网格） |
| 平板端 | 768px – 1023px（能力卡双列，其他保持） |
| 手机端 | < 768px（单列，汉堡菜单） |
| 小屏手机 | < 480px（字体缩小） |

## 可访问性

- 遵循 WCAG 2.1 AA 对比度要求
- 支持键盘导航（Tab 顺序合理，Focus visible 可见）
- 尊重 `prefers-reduced-motion` 系统设置（自动禁用动画）
- 所有交互元素均有明确的 aria 属性
- 图标使用内联 SVG；证书图片带 `alt` 文本并启用 `loading="lazy"`

## 性能优化

- 零外部 JS/CSS 框架依赖
- 图标全部使用内联 SVG（无额外 HTTP 请求）
- 仅加载 Inter 字重 400/500/600/700（无需 italic 变体）
- 无 Google Fonts 渲染阻塞（`display=swap`）
- CSS/JS 均为纯文本，无编译步骤
- `assets/` 下的 PDF 与证书图片为本地静态资源：证书图片已启用懒加载；
  PDF 体积较大（约 0.5–0.6 MB/份），如需可考虑压缩后再发布

## 后续扩展建议

按原始需求提示，完成初始发布后可逐步扩展：

1. **`/projects/`** — 各项目的详细案例页，包含业务问题、解决方案、架构图、实施路径和复盘
2. **`/insights/`** — 专业思考系列文章，连接微信公众号或独立博客
3. **`/lab/`** — AI 工具实验、产品原型和技术笔记，展示持续探索的过程

---

**让技术真正进入业务，让方案走向结果。**
