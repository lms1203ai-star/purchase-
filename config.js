/**
 * Peggy's 親友團購小舖 v3.0 — 獨立外部設定檔 (config.js)
 * -----------------------------------------------------------
 * 使用方式：
 * 1. 將此檔案與 index.html 放在同一個靜態空間資料夾（GitHub Pages / Netlify）。
 * 2. 填入您 Google Apps Script 部署後的網頁應用程式網址（以 /exec 結尾）。
 * 3. 日後更新新版 index.html 時，只需覆蓋 index.html，完全不需要重填此設定檔！
 * 4. 若 gasUrl 留空，網頁將自動進入「本機展示測試模式」（含擬真範例資料，不寫入正式試算表）。
 */
window.GROUPBUY_CONFIG = {
  // 填入您的正式 GAS /exec 網址，例如：
  // gasUrl: 'https://script.google.com/macros/s/AKfycbxxxxxxxxxxxxxxxx/exec',
  gasUrl: '',

  // 預設品牌資訊（若雲端該團 configJson 有自訂則優先使用雲端設定）
  defaultPlatformTitle: "Peggy's 親友團購小舖",
  defaultPlatformSubtitle: '溫潤選品・免登入自助跟單・透明分攤試算'
};
