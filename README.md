# 醫療敘事網站架設指南 (GitHub Pages)

這是一個參考 **The Pudding** 風格製作的互動式醫療教學網站。

## 1. 準備圖片資源
由於圖片是由 AI 產生的，請將以下路徑的檔案複製到 `website` 資料夾中，並重新命名：

*   **背景圖片 (Hero Scene)**:
    *   來源：`C:\Users\User\.gemini\antigravity\brain\3b79faa1-fecf-4c77-97ab-c4ff6369122a\surgery_hero_scene_final_1777525207988.png`
    *   更名為：`hero.png`
*   **解剖圖 (Anatomy Illustration)**:
    *   來源：`C:\Users\User\.gemini\antigravity\brain\3b79faa1-fecf-4c77-97ab-c4ff6369122a\bronchospasm_anatomy_final_1777525313338.png`
    *   更名為：`anatomy.png`

## 2. 上傳至 GitHub
1.  在 GitHub 上建立一個新的儲存庫 (Repository)，名稱可以叫 `bronchospasm-story`。
2.  將 `website` 資料夾中的所有內容 (`index.html`, `style.css`, `script.js`, `hero.png`, `anatomy.png`) 上傳。
3.  進入儲存庫的 **Settings** > **Pages**。
4.  在 **Build and deployment** 下，選擇 **Deploy from a branch**，並將 Branch 設為 `main` (或 `master`)，資料夾設為 `/ (root)`。
5.  點擊 **Save**。大約 1-2 分鐘後，您就可以透過 `https://<您的帳號>.github.io/bronchospasm-story/` 存取網站。

## 3. 網站功能說明
*   **Scrollytelling**: 捲動頁面時，背景會自動切換，EtCO2 波形會動態變形為「鯊魚鰭」狀，SpO2 數值也會同步下降。
*   **互動測驗**: 頁面底部設有國考題測驗。
*   **詳解系統**: 點擊「提交答案」後，會顯示每題的正確答案與詳細臨床解釋。
