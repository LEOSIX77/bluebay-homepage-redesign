# 倍力首頁改版

首頁不同段落的 HTML 視覺與動態提案。

- [公開提案入口](https://leosix77.github.io/bluebay-homepage-redesign/)
- [整頁定案](approved/warm.html) 直接使用三段暖灰定稿。原灰僅供比較。
- [定案與程式碼](approved/) 依首頁位置排列，固定編號不變。先將 [BB00](approved/00-home.html) 貼到首頁最上方，區塊上下間距設為 0。大 Banner 下方依序為 BB02 分類、BB01 品牌方案 04、BB03 專業團隊。
- [品牌理念與主打商品：早期三案比較](https://leosix77.github.io/bluebay-homepage-redesign/sections/brand-story/)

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

## 方案 04：桌機環繞／手機組裝

[開啟分流方案](https://leosix77.github.io/bluebay-homepage-redesign/sections/brand-story/hybrid.html)

701px 以上使用前後透視環繞，精細指標裝置加上滑鼠視差；700px 以下使用捲動鎖定組裝。沿用既有配色、排版與商品。動態降低偏好顯示完整靜態組合。視窗跨斷點時清除上一套動畫及鎖定空間。獨立頁尾保留返回提案入口，讓鎖定結束有足夠捲動空間；嵌入 SHOPLINE 時由實際下一段承接。

## [定稿區塊與程式碼](https://leosix77.github.io/bluebay-homepage-redesign/approved/)

BB01 品牌理念與主打商品採用方案 04。正式維護檔案為 `approved/01-brand.html`，包含區塊 HTML、CSS、JS。定稿頁直接讀取這份檔案。試改只在分頁內有效，提交 GitHub 後才會更新定稿。SHOPLINE 需另行貼上。

商品圖、字型及動畫程式由本專案 sections/brand-story/assets 提供，請保留這些公開路徑。更換商品圖後應重新核對手機版透明邊界與落點。

新增定稿時，在 approved 新建獨立 HTML 片段，使用不同編號與選擇器前綴，並在 approved/index.html 的 catalog 增加一筆 file、meta、title、note。檔名使用數字、連字號與小寫英文，例如 02-category.html。

BB02 六分類互動選單的正式維護檔案為 [approved/02-category.html](approved/02-category.html)。從[定稿頁 BB02](https://leosix77.github.io/bluebay-homepage-redesign/approved/#bb02)複製整段 HTML、CSS 與 JavaScript。每個分類各有一個連結，修改 href 與 crate-name 文字即可。插圖取自 sections/category-menu/illustrations，字型使用 Google Fonts 的 Huninn。請保留插圖路徑。定稿檔獨立於提案頁，更新後須重新貼入 SHOPLINE。
