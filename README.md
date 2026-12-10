# UVA Taiwanese Graduate Students Association 台灣研究生學生會網站

繁體中文的新生與 Charlottesville 生活指南，發布於 https://uva-tgsa.github.io/ 。

## 技術與本機預覽

純 HTML、CSS、JavaScript，沒有套件、編譯步驟或付費服務。

```sh
python3 -m http.server 8000
```

在瀏覽器開啟 http://localhost:8000 。請在儲存庫根目錄執行。

## 編輯內容

- `content.js`：8 個指南主題、官方連結、3 階段準備清單與 FAQ。
- `index.html`：單純封面，導覽與主要按鈕連往獨立頁面。
- `newcomer.html`：三階段新生清單。
- `guides.html`：生活指南搜尋、分類與官方資源。
- `faq.html`：常見問題。
- `about.html`：學生會介紹、TGSA Facebook 社團與資訊補充入口。
- `guide.html`：指南頁面共用版型，以 `?id=housing` 等參數選擇主題。
- `styles.css`：配色、排版、手機與列印樣式。
- `app.js`：搜尋、分類、導覽選單、指南呈現、清單本機儲存。
- `assets/`：網站自製校園示意插畫與圖示，非校方官方標誌。
- `404.html`：找不到頁面的提示。
- `.nojekyll`：讓 GitHub Pages 直接發布靜態檔案。

在 GitHub 開啟檔案，選擇 Edit，編輯並提交到 `main`，GitHub Pages 會自動更新。較大的修改建議先用分支與 Pull Request 審閱。

## 發布設定

儲存庫 Settings → Pages → Build and deployment：Source 選 **Deploy from a branch**，Branch 選 **main**、目錄選 **/(root)**，按 Save。無需 GitHub Actions 工作流程或任何密鑰。初次部署需等候 GitHub 完成建置。

## 內容原則

1. 目前整理日期為 2026-11-30；有編輯時更新 `content.js` 的日期與首頁頁尾日期。
2. 規定與期限連到適用年度官方公告，不複製過期的年度時程、價格或個別同學經驗當成保證。
3. TGSA Facebook 社團為 https://www.facebook.com/groups/112326065453314 。不虛構活動、幹部、信箱或報名表。
4. 社群連結或 TGSA 專用信箱有變動時，更新 `about.html` 與 `content.js` 的 FAQ。
5. 不將個人 Gmail、證件、學生資料或群組內私密資訊放進公開儲存庫。
6. 清單僅透過瀏覽器 localStorage 儲存於使用者裝置；不會同步、上傳或跨裝置共享，沒有追蹤器。

## 交接建議

- 建議由 Organization 持有儲存庫，將下一屆幹部加入現有組織，避免每年更換網站網址。
- 經組織同意後，安排至少兩位可信任的 Owner，並確保各自帳號復原方式可用。這是建議，本站建置沒有新增成員或變更權限。
- 若 fork 到其他組織，根據新組織名稱重新命名 `<organization>.github.io`，並更新 README 與頁面中的 GitHub issue 連結。
- 每學期檢查官方連結、社群入口、幹部資訊與新生時程，保留變更紀錄。

## 上線前／修改後檢查

- 桌面與手機排版、選單、鍵盤操作。
- 搜尋與分類、空搜尋結果、各指南連結與錯誤 id。
- 清單跨階段進度、重新整理後保留、重設。
- 所有外部連結、資料適用學期，以及不得包含私密資訊。

## 暫時不被搜尋收錄

首頁、四個導覽頁及共用指南頁均保留 `<meta name="robots" content="noindex">`。這不是存取保護，知道網址仍能開啟。準備開放搜尋時，移除各頁的 noindex 標記後提交即可。新增頁面在開放前也應保留相同標記。不要以 robots.txt 阻擋爬取，否則搜尋引擎讀不到 noindex。

舊的首頁區段連結（例如 `index.html#checklist`）會導向對應的新頁面。
