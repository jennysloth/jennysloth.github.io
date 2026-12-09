---
title: "全球能源轉型與台灣能源結構"
description: "資料探勘課的期末專題，用世界能源資料看台灣的能源轉型落後在哪。"
summary: "資料探勘課的期末專題。用 Our World in Data 的世界能源資料，看全球能源轉型走到哪，再拿台灣出來比。"
category: "Academic"
published: 2026-05-22
status: "published"
tools: ["Python", "pandas", "scikit-learn", "Jupyter Notebook"]
chart: "energy"
repo: "https://github.com/jennysloth/Global-Energy-Transition-and-Taiwan-Energy-Structure-Challenges"
---

## 在做什麼

資料探勘概論的期末專題，兩人一組。資料是 Our World in Data 的 World Energy Consumption，從 1900 到 2022 年，兩萬兩千多筆、129 個欄位、306 個國家和地區。

我們想知道兩件事：全球的能源轉型現在進行到哪裡，還有台灣跟世界、跟幾個主要國家（德國、中國、日本、美國、印度）比起來差多少。

## 怎麼做

- 先做 EDA，把全球能源消耗和能源結構的變化畫出來
- 比較 2000 到 2022 年各國的再生能源占比、化石燃料占比、發電碳強度
- 用 2022 年的資料做相關分析
- K-means 分群（先標準化、去掉缺值），再用 PCA 降到二維畫出來，看台灣跟哪些國家分在一起
- 用線性迴歸把台灣的再生能源占比外推到 2030 年

缺值沒有亂補，欄位缺了就直接排除。

## 結果

下面的圖可以切換三個指標，也可以選一個國家跟台灣、全球比。

<div data-chart-slot="energy"></div>

2022 年的數字：

| | 全球 | 台灣 |
|---|---|---|
| 再生能源占比 | 14.2% | 4.4% |
| 化石燃料占比 | 81.8% | 91.1% |
| 發電碳強度（gCO2/kWh） | 436 | 561 |

跟全球比，台灣的再生能源比例偏低，很依賴化石燃料，發電碳強度也比較高。用線性迴歸外推到 2030 年，台灣的再生能源占比大約是 3.6%，比 2022 年還低。這個外推只能拿來看趨勢，不能當成預測。

所有圖表和 notebook 都在 GitHub 上。
