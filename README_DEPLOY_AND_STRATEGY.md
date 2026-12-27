# 郭家勳 Chapman Kuo — 官方雙語網站部署與國際藏家／畫廊推廣策略指南

本專案為純靜態網頁（HTML / CSS / Vanilla JS），無需後端伺服器或建置工具，可直接部署至免費空間，長期穩定運作。

---

## 一、免費網域與全球高速託管方案比較（推薦 TOP 3）

| 方案 | 免費網址範例 | 優勢 | 適用情境 |
| :--- | :--- | :--- | :--- |
| **1. Cloudflare Pages（最推薦）** | `chapmankuo.pages.dev` | 全球 300+ CDN 節點（歐美／東京／香港載入極快）、**無限流量**、免費 HTTPS、未來綁定自訂網域（如 `chapmankuo.com`）零費用 | **面向歐美、香港、東京國際藏家與畫廊的首選** |
| **2. GitHub Pages（最穩健）** | `chapmankuo.github.io` | 免費、零維護、直接由 GitHub Repository 自動發佈、適合學術單位長期引用 | 學術機構、博物館檔案長期保存與備份 |
| **3. Netlify / Vercel** | `chapmankuo.netlify.app` | 拖曳資料夾 30 秒即可上線（Netlify Drop），並內建免費表單收信功能 | 想最快免指令上線、直接接收網頁表單 |

> **進階品牌建議（未來朝頂級畫廊代理邁進時）**：
> 當網站開始對外投遞給國際畫廊（如 Pace / White Cube / 大未來林舍 / 耿畫廊 / 亞洲藝術中心 / 尊彩等）或巴塞爾藝術展（Art Basel）藏家時，強烈建議加購專屬一級網域 **`chapmankuo.com`**（透過 Cloudflare Registrar 註冊約 **USD $10/年**，約台幣 320 元／年），免費綁定至上述 Cloudflare Pages 或 GitHub Pages。擁有獨立 `.com` 網域能立刻建立藍籌藝術家的專業信譽。

---

## 二、5 分鐘免費上線步驟

### 方法 A：使用 GitHub + Cloudflare Pages（一次設定、終身免費且全球最快）
1. **建立免費 GitHub 帳號**：建議帳號名稱取為 `chapmankuo`（網址會非常專業乾淨）。
2. **建立新 Repository**：命名為 `chapmankuo.github.io`（設為 Public）。
3. **上傳本資料夾內全部檔案**（`index.html`、`css/`、`js/`、`assets/`、`robots.txt`）。
   - 若使用終端機：
     ```bash
     cd /Users/chia-hsunkuo/.gemini/antigravity/scratch/kuo-chia-hsun-art
     git init
     git add .
     git commit -m "Initial release: Chapman Kuo bilingual museum portfolio"
     git branch -M main
     git remote add origin https://github.com/chapmankuo/chapmankuo.github.io.git
     git push -u origin main
     ```
4. **開啟 GitHub Pages**：進入 GitHub Repository → `Settings` → `Pages` → Source 選 `Deploy from a branch` → `main / (root)` → Save。2 分鐘後即可透過 `https://chapmankuo.github.io` 全球訪問。
5. **（選配）加速歐洲／北美連線**：登入免費的 Cloudflare Pages → 連結同一個 GitHub Repo → 即可同時獲得全球 CDN 加速的 `https://chapmankuo.pages.dev`。

### 方法 B：零指令 30 秒上線（Netlify Drop）
1. 註冊免費 [Netlify](https://app.netlify.com) 帳號。
2. 進入 `Sites` → 直接將整個 `kuo-chia-hsun-art` 資料夾拖曳到上傳區，30 秒即產生全球 HTTPS 網址，並可在 Site settings 修改免費子網域名稱（如 `chapmankuo.netlify.app`）。

### （選配）升級「免開郵件軟體」直接收信表單
目前洽詢表單支援「一鍵開啟 Email 寄信」與「一鍵複製洽詢文字」。若希望藏家填寫完直接送出、不需開啟電腦郵件軟體，只需到免費的 **Formspree** 或 **Web3Forms** 申請一組免費表單端點（每月免費 50–250 封），貼入 `index.html` 的 `<form action="...">` 即可即時收信至 `chapmankuo@gmail.com`。

---

## 三、讓學術單位、畫廊、美術館與國際藏家看見「創作脈絡與增值潛力」的四大策略

1. **學術與策展背書前置化（已內建於網站架構）**
   - 頂級畫廊與機構藏家評估一位藝術家是否有長期升值潛力，核心指標在於 **Institutional Validation（美術館與學術背書）**：
     - 法國龐畢度中心首席策展人 **Cécile Debray** 於東京 Art Olympia 親自評選頒獎（網站首屏與榮譽專區皆已重點呈現原始證書與評審背景）。
     - 文化部獎勵博士論文《臺灣當代超驗藝術的地域性生產》＋世安美學論文獎＋校史館館長與藝文中心主管身分。
     - **2026 年新型專利「文物穩定保存裝置」（M690592）**：對高階藏家而言，作品材質穩定性與保存標準是決定收藏意願的關鍵，此專利是最具說服力的差異化優勢。
2. **作品編號制度化（Catalogue Raisonné 思維）**
   - 本網站已為全部 53 件作品建立標準化典藏編號（如 `CK-DK-01`、`CK-ES-10`、`CK-AP-01`）並同時標示**公分（cm）與英吋（in）**，符合歐美畫廊與拍賣行（Sotheby's / Christie's）專業著錄格式。
3. **主動建立國際藝術資料庫與 Google 學術曝光（免費且高權重）**
   - **Google Search Console**：上線後提交 `sitemap.xml`，讓中英文搜尋 `Chapman Kuo`、`郭家勳`、`Taiwan Contemporary Art` 優先收錄官方網站（網站已內建 `Schema.org Person JSON-LD` 結構化資料）。
   - **Artfacts.net / Artsy / MutualArt / Asia Art Archive（亞洲藝術文獻庫）**：將本網站網址、東京 Art Olympia 展歷、北京中央美院展歷與桃園創作獎履歷主動登錄至國際藝術家索引平台，建立可追蹤的國際排名曲線。
   - **ORCID / Google Scholar / ResearchGate**：將學術檔案與個人官方網站互相導流，強化「學者型藝術家」的全球學術權威。
4. **畫廊代理簡報（Viewing Room & Dossier PDF）工作流**
   - 寄信給目標畫廊總監或美術館策展人時，可同時附上：
     1. 網站首頁連結（可直接切換英文 `EN` 並點擊 2K 放大檢視《資本論》與《祭壇畫》細節）；
     2. 透過網站內建的 **「列印／另存美術館履歷 PDF」** 功能產出的精簡中英文雙語 Dossier PDF。
   - 建議在實體作品補齊最新 **2020–2026 年新作** 與 **展覽現場空間照（Installation Views）**，未來只需在 `js/data.js` 增加項目即可即時更新作品集。
