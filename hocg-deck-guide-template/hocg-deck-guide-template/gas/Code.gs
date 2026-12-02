/**
 * hololive OFFICIAL CARD GAME 解説テンプレートアプリ用
 * Googleドライブ画像フォルダ連携スクリプト（Google Apps Script）
 *
 * 【できること】
 * Googleドライブ上のカード画像フォルダ（例: "Cards - コピー"）を走査し、
 * ファイル名（例: "hBP06-006_0.png"）とGoogleドライブのファイルIDの対応表JSONを
 * APIキー不要で自動生成・配信します。
 *
 * 【セットアップ手順】
 * 1. Googleドライブでカード画像フォルダの共有設定を「リンクを知っている全員（閲覧者）」にします。
 * 2. GoogleドライブのフォルダURLの末尾（.../folders/ここがフォルダID）をコピーし、
 *    下の FOLDER_ID に貼り付けます。
 * 3. https://script.google.com/ で新規プロジェクトを作成し、このコードを貼り付けます。
 * 4. 方法A（Webアプリとして自動連携）:
 *      右上の「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」
 *      ・実行ユーザー: 自分
 *      ・アクセスできるユーザー: 全員
 *      発行されたURLを、解説Webアプリの「画像ソース設定 → GAS WebアプリURL」に貼り付け！
 * 5. 方法B（静的JSONファイルとして書き出し）:
 *      上部メニューから関数 `exportMapToDrive` を実行すると、
 *      Googleドライブ直下に `drive-image-map.json` が作成されます。
 *      そのJSONを解説Webアプリの「マップJSON読込」または data/ に配置して使えます。
 */

const FOLDER_ID = 'YOUR_GOOGLE_DRIVE_FOLDER_ID_HERE';

/**
 * フォルダ内の画像ファイルから { "hBP06-006_0": "FILE_ID", ... } マップを生成
 */
function buildCardImageMap() {
  if (!FOLDER_ID || FOLDER_ID === 'YOUR_GOOGLE_DRIVE_FOLDER_ID_HERE') {
    throw new Error('FOLDER_ID を実際のGoogleドライブのフォルダIDに書き換えてください。');
  }

  const folder = DriveApp.getFolderById(FOLDER_ID);
  const files = folder.getFiles();
  const map = {};
  let count = 0;

  while (files.hasNext()) {
    const file = files.next();
    const mime = file.getMimeType();
    if (!mime || !mime.startsWith('image/')) continue;

    const fileName = file.getName();
    const id = file.getId();
    // 拡張子を除いたキー（例: hBP06-006_0）
    const baseKey = fileName.replace(/\.[^.]+$/, '');
    map[baseKey] = id;
    map[fileName] = id;

    // バリアント番号なしのフォールバックキー（例: hBP06-006）も未登録なら登録
    const shortKey = baseKey.replace(/_\d+$/, '');
    if (!map[shortKey]) {
      map[shortKey] = id;
    }
    count++;
  }

  return {
    generatedAt: new Date().toISOString(),
    totalImages: count,
    files: map
  };
}

/**
 * Webアプリエンドポイント（GETリクエストでJSONを返却）
 */
function doGet(e) {
  try {
    const result = buildCardImageMap();
    const output = ContentService
      .createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);
    return output;
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * 静的ホスティング用に drive-image-map.json をGoogleドライブへ保存
 */
function exportMapToDrive() {
  const result = buildCardImageMap();
  const jsonText = JSON.stringify(result, null, 2);
  const fileName = 'drive-image-map.json';
  const existing = DriveApp.getFilesByName(fileName);
  if (existing.hasNext()) {
    existing.next().setContent(jsonText);
  } else {
    DriveApp.createFile(fileName, jsonText, MimeType.PLAIN_TEXT);
  }
  Logger.log('完了: ' + result.totalImages + '枚のカード画像をマッピングしました。');
}
