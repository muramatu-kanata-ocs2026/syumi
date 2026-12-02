# hololive OFFICIAL CARD GAME 解説資料テンプレート Webアプリ

hololive OFFICIAL CARD GAME（ホロカ）のデッキ解説・カード性能解説・ターン別盤面展開を、ブラウザ上でプレゼン＆再利用できるテンプレートWebアプリです。
ビルド不要（純粋なHTML / CSS / JavaScript）のため、GitHub Pages・Firebase Hosting・Netlify・Vercel やローカル環境でそのまま動きます。

初期データとして **ムーナ・ホシノヴァ（AREA 15）解説資料** が組み込まれており、他のデッキの解説資料も「テンプレート編集」やJSON差し替えで簡単に量産できます。

---

## ファイル構成

```text
hocg-deck-guide-template/
├── index.html               # アプリ本体
├── css/
│   └── style.css            # ホロカ風クリスタルダークUI・プレイマット・印刷対応CSS
├── js/
│   ├── presets.js           # 初期プリセット（ムーナ解説サンプル＋白紙テンプレート）
│   ├── image-loader.js      # Googleドライブ連携・ローカル読込・URL解決エンジン
│   └── app.js               # 画面描画・盤面シミュレーター・テンプレートエディタ本体
├── data/
│   ├── moona-sample.json    # ムーナ・ホシノヴァ解説データ（サンプル）
│   └── template-blank.json  # 他デッキ作成用の白紙テンプレートJSON
├── gas/
│   └── Code.gs              # Googleドライブ画像フォルダ連携用 Google Apps Script
├── assets/
│   └── card-back.png        # ホロカ裏面画像（フォールバック＆デッキ表示用）
└── cards/                   # ローカル／自前ホスティングで画像を直接置く場合のフォルダ
```

---

## Googleドライブのカード写真を使う方法（4パターン対応）

カード画像ファイル名（例：`hBP06-006_0.png`、`hBP01-088_0.png`、`hBP06-053_0.png`）を自動で認識します。用途に合わせて一番楽な方法を選んでください。

### 方法1：Google Apps Script（GAS）連携【APIキー不要・おすすめ】
1. Googleドライブでカード画像が入ったフォルダ（例：`Cards - コピー`）の共有設定を **「リンクを知っている全員（閲覧者）」** に変更します。
2. GoogleドライブのフォルダURL末尾（`/folders/` 以降のID）をコピーします。
3. [Google Apps Script](https://script.google.com/) で新規プロジェクトを作成し、`gas/Code.gs` の中身を貼り付けて `FOLDER_ID` を書き換えます。
4. 右上「デプロイ」→「新しいデプロイ」→ 種類：**ウェブアプリ**（アクセスできるユーザー：**全員**）でデプロイします。
5. 発行されたURLを、本Webアプリ右上の **「Googleドライブ / 画像設定 → ② GAS連携」** に貼り付けて取得を押すと、フォルダ内の全カード画像が自動反映されます。
   - ※ `exportMapToDrive()` を実行して書き出した `drive-image-map.json` を `data/` に置き、URLに `?map=data/drive-image-map.json` を付けて公開すれば、閲覧者全員に即座にGoogleドライブ画像を表示できます。

### 方法2：ローカルフォルダ一括読込（手元で最速確認）
1. Googleドライブからカード画像フォルダをPCにダウンロードします。
2. アプリ右上の **「Googleドライブ / 画像設定 → ① ローカルフォルダ一括読込」** からフォルダを選ぶだけで、全カード画像が即座に表示されます。

### 方法3：Google Drive API v3 直接連携
1. フォルダを「リンクを知っている全員（閲覧者）」にします。
2. 「Googleドライブ / 画像設定 → ③ GoogleドライブAPI直接連携」にフォルダIDとGoogle Drive APIキーを入力して取得します。

### 方法4：自前サーバーに画像を配置（GitHub Pages / Firebase Hosting）
- `cards/` フォルダに使うカードのPNG（例：`hBP06-006_0.png`）を置けば、設定不要でそのまま読み込まれます。
- カード個別にGoogleドライブ共有URL（`https://drive.google.com/file/d/.../view`）を編集画面から直接貼ることも可能です（自動で画像表示用URLに変換されます）。

---

## 他のデッキ解説をテンプレートから作る方法

1. 上部タブの **「テンプレート編集」** を開きます。
2. **「4. テンプレート切替・出力」** から「白紙テンプレートを読み込む」を押します。
3. テーマカラー（青・緑・赤・白・紫・黄）、カード性能、各ターンの盤面配置を編集します。
4. 右上の **「JSON保存」** で `pekora.json` などのファイル名で保存します。
5. 保存したJSONを `data/` フォルダへ配置し、公開URLに以下のようにクエリを付けると、**1つのWebアプリで何種類ものデッキ解説URLを発行できます**：
   - `https://あなたのドメイン/?data=data/moona-sample.json`
   - `https://あなたのドメイン/?data=data/pekora.json`
   - Googleドライブマップ併用：`https://あなたのドメイン/?data=data/pekora.json&map=data/drive-image-map.json`

---

## デッキJSONインポートについて

「デッキレシピ」タブの **「デッキJSON読込」** ボタンから、以下の形式のホロカデッキJSONをそのまま読み込めます。

```json
{
  "oshiCardNumber": "hBP06-006_1",
  "mainDeckCardNumbers": ["hBP01-088_1", "..."],
  "yellDeckCardNumbers": ["hY04-003_0", "..."]
}
```
