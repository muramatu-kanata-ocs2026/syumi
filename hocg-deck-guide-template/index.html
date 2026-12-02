<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>hololive OFFICIAL CARD GAME 解説資料テンプレート</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="./css/style.css" />
</head>
<body data-theme="blue">

  <!-- 上部ナビゲーション -->
  <header class="topbar">
    <div class="brand">
      <div class="brand-badge">HC</div>
      <div>
        <div class="brand-title" id="headerTitle">hololive OCG 解説資料</div>
        <div class="brand-sub">再利用可能デッキ解説・盤面シミュレーターテンプレート</div>
      </div>
    </div>

    <nav class="nav-tabs" role="tablist">
      <button class="nav-tab active" data-tab="overview">概要</button>
      <button class="nav-tab" data-tab="cards">カード性能</button>
      <button class="nav-tab" data-tab="board">盤面展開</button>
      <button class="nav-tab" data-tab="deck">デッキレシピ</button>
      <button class="nav-tab" data-tab="editor">テンプレート編集</button>
    </nav>

    <div class="topbar-actions">
      <span class="status-pill" id="imageSourceStatus">標準パス参照</span>
      <button class="btn btn-primary" id="btnOpenImageModal">Googleドライブ / 画像設定</button>
      <button class="btn" id="btnExportJson" title="現在の解説データをJSON保存">JSON保存</button>
      <label class="btn" title="保存した解説JSONを読み込む">
        JSON読込
        <input type="file" id="inputImportGuideJson" accept=".json" hidden />
      </label>
      <button class="btn" id="btnFullscreen" title="プレゼン用に全画面表示">全画面</button>
    </div>
  </header>

  <!-- メインコンテンツ -->
  <main class="main-container">
    <!-- 1. 概要 -->
    <section id="panel-overview" class="view-panel active"></section>

    <!-- 2. カード性能解説 -->
    <section id="panel-cards" class="view-panel"></section>

    <!-- 3. ターン別盤面展開 -->
    <section id="panel-board" class="view-panel"></section>

    <!-- 4. デッキレシピ -->
    <section id="panel-deck" class="view-panel"></section>

    <!-- 5. テンプレート編集 -->
    <section id="panel-editor" class="view-panel"></section>
  </main>

  <!-- 画像ソース設定モーダル（Googleドライブ連携・ローカルフォルダ一括読込・パス設定） -->
  <div class="modal-backdrop" id="imageSourceModal">
    <div class="modal-dialog">
      <div class="modal-header">
        <h2>Googleドライブ / カード画像ソース設定</h2>
        <button class="btn btn-sm" id="btnCloseImageModal">閉じる</button>
      </div>

      <div class="modal-tabs">
        <button class="btn btn-sm btn-primary" data-imgtab="local">① ローカルフォルダ一括読込（最速）</button>
        <button class="btn btn-sm" data-imgtab="gas">② Googleドライブ連携（GAS / マップJSON）</button>
        <button class="btn btn-sm" data-imgtab="api">③ GoogleドライブAPI直接連携</button>
        <button class="btn btn-sm" data-imgtab="path">④ 自前サーバー相対パス設定</button>
      </div>

      <!-- Tab: Local Folder -->
      <div class="img-tab-pane" id="imgtab-local">
        <p style="font-size:13.5px; color:#cbd5e1; margin-top:0;">
          Googleドライブのカード画像フォルダ（例：<code>Cards - コピー</code>）をPCにダウンロード済みの場合、フォルダごと選択するだけで <code>hBP06-006_0.png</code> などの画像を全ページへ一括反映できます（サーバー不要・即時表示）。
        </p>
        <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
          <label class="btn btn-primary">
            カード画像フォルダを選択
            <input type="file" id="inputLocalFolder" webkitdirectory directory multiple hidden />
          </label>
          <span id="localFolderResult" style="font-size:12.5px; color:var(--accent-1);"></span>
        </div>
      </div>

      <!-- Tab: GAS / Map JSON -->
      <div class="img-tab-pane" id="imgtab-gas" style="display:none;">
        <p style="font-size:13.5px; color:#cbd5e1; margin-top:0;">
          同梱の <code>gas/Code.gs</code> を使えば、<strong>Google Cloud APIキー不要</strong>でGoogleドライブのフォルダ内全画像を自動参照できます（フォルダ共有設定を「リンクを知っている全員（閲覧者）」にしてください）。
        </p>
        <div class="form-group">
          <label>GAS ウェブアプリURL（デプロイ済みURL）</label>
          <input type="url" class="form-control" id="inputGasUrl" placeholder="https://script.google.com/macros/s/.../exec" />
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:16px;">
          <button class="btn btn-primary" id="btnFetchGas">GASからGoogleドライブ画像一覧を取得</button>
        </div>

        <hr style="border:none; border-top:1px solid var(--border-subtle); margin:16px 0;" />

        <div class="form-group">
          <label>または GASで書き出した <code>drive-image-map.json</code> を読み込む</label>
          <label class="btn" style="width:fit-content;">
            drive-image-map.json を選択
            <input type="file" id="inputDriveMapJson" accept=".json" hidden />
          </label>
        </div>
      </div>

      <!-- Tab: Drive API -->
      <div class="img-tab-pane" id="imgtab-api" style="display:none;">
        <p style="font-size:13.5px; color:#cbd5e1; margin-top:0;">
          Google Drive API v3 を使って、公開設定のGoogleドライブフォルダから直接ファイル名と画像IDを取得します。
        </p>
        <div class="form-group">
          <label>Googleドライブ フォルダID（URLの <code>/folders/</code> 以降の文字列）</label>
          <input type="text" class="form-control" id="inputDriveFolderId" placeholder="例: 1AbCdEfGhIjKlMnOpQrStUvWxYz..." />
        </div>
        <div class="form-group">
          <label>Google Drive APIキー</label>
          <input type="password" class="form-control" id="inputDriveApiKey" placeholder="AIza..." />
        </div>
        <div class="form-group">
          <label>Googleドライブ画像表示形式</label>
          <select class="form-control" id="selectDriveFormat">
            <option value="lh3">lh3.googleusercontent.com（高画質・推奨）</option>
            <option value="thumbnail">drive.google.com/thumbnail（フォールバック向け）</option>
          </select>
        </div>
        <button class="btn btn-primary" id="btnFetchDriveApi">Drive APIから画像一覧を取得</button>
      </div>

      <!-- Tab: Base Path -->
      <div class="img-tab-pane" id="imgtab-path" style="display:none;">
        <p style="font-size:13.5px; color:#cbd5e1; margin-top:0;">
          GitHub Pages や Firebase Hosting などにカード画像を一緒または別サーバーへ配置する場合のベースパスを指定します。
        </p>
        <div class="form-group">
          <label>画像ベースURL / 相対パス</label>
          <input type="text" class="form-control" id="inputBaseUrl" placeholder="./cards/" />
        </div>
        <div class="form-group">
          <label>デフォルト拡張子</label>
          <input type="text" class="form-control" id="inputDefaultExt" placeholder=".png" />
        </div>
        <button class="btn btn-primary" id="btnSavePathConfig">パス設定を保存して再描画</button>
      </div>
    </div>
  </div>

  <!-- カード拡大ライトボックス -->
  <div class="modal-backdrop" id="lightboxModal">
    <div class="lightbox-content">
      <img id="lightboxImg" src="" alt="カード拡大表示" />
      <div id="lightboxCaption" style="font-size:14px; font-weight:800; color:#f8fafc;"></div>
      <button class="btn btn-sm" id="btnCloseLightbox">閉じる</button>
    </div>
  </div>

  <!-- トースト通知 -->
  <div class="toast" id="toast"></div>

  <script src="./js/presets.js"></script>
  <script src="./js/image-loader.js"></script>
  <script src="./js/app.js"></script>
</body>
</html>
