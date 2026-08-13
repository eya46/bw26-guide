# BW2026 出行攻略

Bilibili World 2026（上海·国家会展中心）观展攻略，移动端优先的单页应用。整理展会日程、UP 主、展商与票务信息，支持本地记录进度与笔记。

## 功能

- **日程**：7/11（Day2）、7/12（Day3）两天日程浏览
- **UP 主 / 展商**：展示嘉宾动态、展台信息、周边与无料活动
- **票务**：套票、周边预售、领取信息
- **本地进度**：每个条目可标记「待办 / 完成 / 跳过」并添加笔记，数据存于 `localStorage`

## 技术栈

- Vue 3（`<script setup>` SFC）
- TypeScript
- Vite
- pnpm

## 快速开始

```bash
pnpm install
pnpm dev      # 本地开发
pnpm build    # 构建产物到 dist/
pnpm preview  # 预览构建产物
```

## 目录结构

```
src/
├── components/     # ScheduleView / UpsView / ExhibitorsView / TicketsView
├── composables/    # useStorage：localStorage 状态与笔记持久化
├── data/           # bw2026.json 展会数据 + 类型定义
├── assets/         # 静态资源
└── style.css       # 全局样式
public/
└── pic/            # 展台 / 嘉宾图片
```

## 数据说明

展会数据集中在 `src/data/bw2026.json`，字段定义见 `src/data/index.ts`。修改数据无需改动组件逻辑。
