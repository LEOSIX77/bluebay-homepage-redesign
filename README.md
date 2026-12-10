# 倍力首頁改版

首頁不同段落的 HTML 視覺與動態提案。

- [公開提案入口](https://leosix77.github.io/bluebay-homepage-redesign/)
- [品牌理念與主打商品：三案比較](https://leosix77.github.io/bluebay-homepage-redesign/sections/brand-story/)

## 目錄

`sections/<段落名稱>/`：各段落的 HTML、CSS、JS 與獨立素材。

目前 `sections/brand-story/` 包含 `index.html` 三案比較、`space.html` 空間環繞、`cluster.html` 捲動鎖定組裝、`spotlight.html` 單品輪播。

## 新增段落

1. 在 sections 下建立新資料夾，放入 index.html 與所需素材，使用相對路徑。
2. 在根目錄 index.html 新增該段落入口。
3. 提交並推送 main；GitHub Pages 自動更新。

## 預覽

在專案根目錄執行 `python -m http.server 8000`，開啟 http://localhost:8000。

## 交付狀態

此專案是設計提案，尚未串接或發布到 SHOPLINE 官網。商品為 AI 輔助去背示意，包裝細字需換回正式素材；短介紹依官方產品資訊整理。保留使用者減少動態偏好。字型授權在各段落 assets/fonts/LICENSES.txt，GSAP 授權資訊保留於 vendor 原始檔。
