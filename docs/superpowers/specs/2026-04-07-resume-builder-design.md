# Resume Builder — MVP 设计文档

## 1. 产品概述

面向所有人的免费在线简历制作平台。MVP 阶段本地运行，无需登录。需要预装 Typst CLI 用于 PDF 导出。

**目标用户：** 应届生、职场人士、自由职业者等所有需要制作简历的人。

**MVP 范围：** 首页 + 编辑器 + 1 套模板 + PDF 导出 + 本地存储。

**不包含：** 用户注册/登录、云端存储、多份简历管理、在线分享链接。

## 2. 技术栈

| 层面       | 选型                              |
| ---------- | --------------------------------- |
| 框架       | Next.js 14 (App Router) + TypeScript |
| 样式       | TailwindCSS + shadcn/ui           |
| 状态管理   | Zustand                           |
| 本地存储   | LocalStorage                      |
| PDF 导出   | Typst（通过 Next.js API Route 调用 typst CLI） |
| 包管理     | pnpm                              |

## 3. 项目结构

```
resume-builder/
├── src/
│   ├── app/
│   │   ├── page.tsx                # 首页
│   │   ├── editor/page.tsx         # 编辑器
│   │   ├── api/export/route.ts     # PDF 导出 API Route
│   │   └── layout.tsx              # 全局布局
│   ├── components/
│   │   ├── editor/                 # 编辑器表单组件
│   │   │   ├── PersonalForm.tsx
│   │   │   ├── ExperienceForm.tsx
│   │   │   ├── EducationForm.tsx
│   │   │   └── SkillsForm.tsx
│   │   ├── preview/                # 简历预览组件
│   │   │   └── ResumePreview.tsx
│   │   ├── templates/              # React 预览模板
│   │   │   └── ClassicTemplate.tsx
│   │   └── ui/                     # shadcn/ui 组件
│   ├── store/
│   │   └── resumeStore.ts          # Zustand 状态管理
│   ├── lib/
│   │   ├── storage.ts              # LocalStorage 读写
│   │   └── exportPdf.ts            # 前端导出调用逻辑
│   └── types/
│       └── resume.ts               # 类型定义
├── templates/
│   └── classic.typ                 # Typst 简历模板
├── public/                         # 静态资源
├── tailwind.config.ts
├── tsconfig.json
├── next.config.js
└── package.json
```

## 4. 页面设计

### 4.1 首页

**布局：** 左文案右预览。

- 左侧：产品标语（"专业简历，轻松搞定"）+ 简介文案 + "立即开始"按钮
- 右侧：简历实物预览效果图（展示模板样例）
- 下方：模板选择区（MVP 仅 1 套，预留扩展位）
- 顶部导航栏：Logo + 品牌名

点击"立即开始"或模板卡片，跳转到 `/editor` 页面。

### 4.2 编辑器

**布局：** 左 40% 编辑区，右 60% 预览区。

**顶部工具栏：**
- 左侧：返回首页按钮 + 简历名称
- 右侧：切换模板按钮（MVP 仅 1 套，灰显）+ 导出 PDF 按钮

**左侧编辑区：**
- 手风琴折叠式表单，每个模块可展开/收起
- 模块顺序：个人信息 → 工作经历 → 教育背景 → 技能特长
- 工作经历和教育背景支持添加多条记录
- 表单变化实时同步到 Zustand store

**右侧预览区：**
- 灰色背景上居中显示白色"纸张"
- 订阅 Zustand store，实时渲染简历内容
- 预览区域可滚动

## 5. 简历数据结构

```typescript
interface PersonalInfo {
  name: string;
  title: string;
  phone: string;
  email: string;
  city: string;
}

interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;   // 格式：YYYY-MM
  endDate: string;     // 格式：YYYY-MM，"至今" 表示在职
  description: string; // 按换行符分割渲染为列表项
}

interface Education {
  id: string;
  school: string;
  major: string;
  degree: string;
  startDate: string;  // 格式：YYYY-MM
  endDate: string;    // 格式：YYYY-MM
}

interface ResumeData {
  personal: PersonalInfo;
  experience: Experience[];
  education: Education[];
  skills: string[];
}
```

## 6. 数据流

```
用户填写表单
    ↓
Zustand store 更新
    ↓ (订阅)              ↓ (防抖自动保存)
预览组件实时渲染          LocalStorage 持久化
    ↓ (导出时)
ResumeData → 填充 .typ 模板 → typst compile → PDF 下载
```

1. 用户在左侧表单填写内容，onChange 事件更新 Zustand store。
2. 右侧 ResumePreview 组件订阅 store，重新渲染简历。
3. store 变化时，防抖 1 秒后自动保存到 LocalStorage。
4. 页面加载时，从 LocalStorage 恢复数据到 store。
5. 点击"导出 PDF"时，前端将 ResumeData 发送到 API Route，服务端将数据填充到 .typ 模板，调用 typst compile 生成 PDF 返回给前端下载。

## 7. 表单验证

**必填字段：** `personal.name`（其余均为选填，允许用户渐进式填写）。

**格式约束：**
- `email`：标准邮箱格式校验
- `phone`：不限格式（国内外号码差异大）
- `startDate` / `endDate`：`YYYY-MM` 格式，使用月份选择器
- `description`：自由文本，无长度限制，按换行符分割为列表项渲染

**验证时机：** 字段失焦时校验，不阻塞输入。仅在导出 PDF 时提示必填字段为空。

## 8. 简历模板：简约专业

单栏布局，黑白配色，目标页面尺寸 A4（210mm x 297mm）：
- 姓名居中，大字体，下方紧跟职位和联系方式
- 各模块用粗分割线分隔，模块标题大写加字间距
- 工作经历：公司名 + 时间靠右对齐，职位在下，描述按换行符渲染为列表
- 教育背景：学校 + 时间靠右对齐，专业和学历在下
- 技能：灰色标签横排展示

**模板组件接口：**
```typescript
interface TemplateProps {
  data: ResumeData;
}
// 所有模板组件统一接收 TemplateProps，便于后续扩展多模板
```

## 9. 技能输入

采用标签/芯片（Tag/Chip）输入模式：
- 输入框中输入技能名称，按 Enter 添加
- 每个标签右侧有 X 按钮可删除
- 标签横排展示，自动换行

## 10. PDF 导出

**方案：** Typst CLI 服务端编译。

**流程：**
1. 前端将 ResumeData JSON 发送到 `POST /api/export`
2. API Route 将 JSON 数据序列化，写入临时 .typ 数据文件
3. 调用 `typst compile classic.typ output.pdf --input data.json`
4. 读取生成的 PDF 文件，返回给前端
5. 前端触发浏览器下载
6. 清理临时文件

**输出特性：**
- 页面尺寸：A4（210mm x 297mm）
- 矢量 PDF，文字可选中/复制/搜索
- ATS 系统可完整解析
- 自动分页，内容多时不会截断
- 文件体积小（通常 < 100KB）

**Typst 模板：** `templates/classic.typ`，接收 JSON 数据渲染简历。

**错误处理：**
- typst CLI 未安装：返回 500，前端提示"PDF 导出服务不可用，请安装 Typst"
- 编译失败：返回 500，前端显示 toast 提示"导出失败，请重试"
- 导出中：按钮显示 loading 状态，防止重复点击

**环境依赖：** 需要预装 Typst CLI。
```bash
# Windows (winget)
winget install --id Typst.Typst

# macOS (Homebrew)
brew install typst

# 或从 GitHub Releases 下载：https://github.com/typst/typst/releases
```

## 11. 边界情况处理

- **空简历：** 预览区显示占位提示"开始填写你的简历"
- **LocalStorage 不可用（隐私模式）：** 正常使用编辑器，顶部显示提示"当前模式下数据不会被保存"
- **LocalStorage 已满：** 捕获异常，toast 提示"存储空间不足"
- **清除浏览器数据：** 下次打开显示空白简历，无恢复机制（MVP 范围内）

## 12. 响应式行为

MVP 优先桌面端体验。移动端（< 768px）：
- 编辑区和预览区上下堆叠（编辑在上，预览在下）
- 预览区缩放至屏幕宽度显示

## 13. LocalStorage 规范

- 存储键名：`resume-builder-data`
- 存储格式：`{ version: 1, data: ResumeData }`
- `version` 字段用于未来数据迁移

## 14. 工具栏"简历名称"

显示静态文本"我的简历"，MVP 不支持编辑。后续可改为可编辑标题配合多份简历管理。

## 15. 本地启动

```bash
pnpm install
pnpm dev
# 打开 http://localhost:3000
```

无需 .env 文件，无需数据库。需要预装 Typst CLI（见第 10 节）。

## 16. 后续扩展方向（不在 MVP 范围内）

- 用户登录（GitHub OAuth / 邮箱密码）
- 云端存储（Prisma + PostgreSQL）
- 更多简历模板（双栏现代、创意设计等）
- 多份简历管理
- 在线分享链接
- 付费功能（高级模板、AI 优化建议）
