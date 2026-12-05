# Jennysloth

Chen-Ling Lin's personal website, built with Astro.

## Local development

```powershell
cd C:\Users\linch\Documents\jennysloth.com
npm install
npm run dev
```

Open `http://localhost:4321`.

## Verification

```powershell
npm run build
```

The production build is written to `dist/`. Pushing `main` deploys the site through GitHub Pages.

## 內容放哪裡

| 內容 | 位置 |
|---|---|
| 文章 | `src/content/writing/`，`draft: true` 的不會公開 |
| 專案 | `src/content/projects/`，`status: "published"` 才會公開 |
| 關於、音樂、筆記、履歷 | `src/content/pages/` |
| 修課紀錄 | `src/content/courseworks/` |
| 選單、社群連結 | `src/data/site.ts` |

首頁的「精選專案」「最新文章」和搜尋索引都會自動抓最新內容；只有首頁的「近況」要手動改 `src/pages/index.astro`。
