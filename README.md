# 健身訓練管理系統 V1.0.0

## 部署（GitHub Pages）
1. 解壓 ZIP，進入 fitness-v1.0.0 資料夾。
2. GitHub 建立新的 repository，例如 fitness-training。選擇 Public（免費 Pages 一般使用公開 repository）。不要上傳私人 JSON 備份或訓練紀錄。
3. 使用 Add file → Upload files，上傳資料夾內的 index.html、manifest.webmanifest、sw.js 以及 css、js、data、assets 完整資料夾，保留原相對路徑。不要把外層資料夾再包一層；README 等說明可以一起上傳。
4. Repository → Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save。
5. 等待 GitHub 顯示實際部署網址，使用 HTTPS 開啟。首次成功載入且離線快取完成後再測試飛航模式。不可直接以 file:// 雙擊 index.html 使用完整 PWA。
6. iPhone：Safari 開啟部署網址 → 分享 → 加入主畫面（若有「以網頁 App 開啟」選項，啟用）→ 新增。從主畫面開啟後再建立正式資料；Safari 與主畫面容器的資料可能獨立。
7. Android：Chrome 選單 → 加到主畫面／安裝應用程式。

## 使用
- 首頁：設定開始日期後可查看週數；實際階段由設定手動選擇。休息日仍可選擇課表。
- 課表：居家 A/B/C，外出 15/30/45 分；開始訓練前選擇初期適應或完整課表。每次訓練建立獨立快照。＋/− 修改當次組數（1–200；減少已填寫或打卡組須確認），打卡會立即排入儲存；重量及次數可不填。請勿在操作瞬間強制終止瀏覽器，等資料庫交易完成。完成此動作可一次勾選或取消全部組。另建一次訓練可同日重複執行。
- 動作庫：搜尋、編輯、圖片上傳、更換、放大及刪除。原始文件無獨立姿勢圖，初始為空。原始 T/H 編號固定，新增時請使用唯一編號。
- 紀錄：日曆、清單、統計、補登、歷史詳情；歷史快照可修改但不受現行課表編輯影響。
- 設定：完整 JSON 匯出、匯入預覽、合併／覆蓋、CSV 匯出、原始資料查閱。合併同識別碼保留本機值；覆蓋須確認。匯出的 JSON 請自行保管，不要上傳公開 repository。
- 目前支援本機使用，未提供跨裝置自動同步。更換裝置／網域／瀏覽器，請先備份，再匯入新環境。
- 資料保護：一般重新整理不應刪除 IndexedDB；清除網站資料、系統儲存回收、無痕模式、設備故障可能遺失資料，必須定期匯出 JSON。

## 手動更新
先匯出 JSON。更新同一 repository 內的程式檔，保留原網域及路徑。連線時使用設定的「手動檢查程式更新」，然後關閉同一網站所有頁面及 PWA，重新開啟。Service Worker 沒有強制 skipWaiting、定時檢查或自動 reload；瀏覽器自身可能在導航時進行標準更新檢查。不要清除網站資料來更新。

## 原始資料
`data/source/` 保存 Word 中的 12 張原始截圖。`data/seed.js` 為初始轉錄；編號與六套課表保留。原始肌群基準、暖身、替換總表、階段目標及問題清單以唯讀原始截圖提供；初始動作庫另有替代動作欄位。無法取得原始個別動作圖卡，故留空。所有原始截圖與使用者個人上傳圖片分開處理。

## 驗收
本交付為待實機驗收版本，非宣告全部驗收通過。請看 `驗收報告.md`。Node 22 可執行 `node tests/model.test.mjs`。本機可用 Python 3 執行 `python -m http.server 8765`，開啟 http://localhost:8765/；另有 Playwright 瀏覽器測試腳本需自行安裝 Playwright 與 Chromium 並視本機路徑調整。正式手機驗收仍須執行。
