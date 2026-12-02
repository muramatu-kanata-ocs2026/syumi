/**
 * hololive OFFICIAL CARD GAME 画像ローダー
 * 以下の5系統の画像ソースをシームレスに統合解決します：
 *  1. カード個別のカスタムURL（Googleドライブ共有リンク自動変換対応）またはアップロード画像
 *  2. ローカルフォルダ一括選択（メモリ上のBlob URL）
 *  3. Googleドライブ連携マップ（GAS Webアプリ / drive-image-map.json / Drive API v3）
 *  4. 自前サーバー相対パス / CDNベースURL（デフォルト: ./cards/{id}.png）
 *  5. フォールバック（カード裏面 assets/card-back.png）
 */

class HOCGImageLoader {
  constructor() {
    this.STORAGE_KEY = 'hocg_guide_image_config_v1';
    this.MAP_STORAGE_KEY = 'hocg_guide_drive_map_v1';

    this.localBlobMap = new Map();     // ローカルフォルダ選択用（セッション限定）
    this.customDataUrlMap = new Map(); // 個別アップロード画像（セッション＋JSON保存対応）
    this.driveFileIdMap = {};          // { "hBP06-006_0": "DRIVE_FILE_ID", ... }

    this.config = {
      baseUrl: './cards/',
      defaultExt: '.png',
      driveApiKey: '',
      driveFolderId: '',
      gasEndpointUrl: '',
      driveImageFormat: 'lh3', // 'lh3' or 'thumbnail'
      cardBackUrl: './assets/card-back.png'
    };

    this.loadSavedState();
  }

  loadSavedState() {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        this.config = { ...this.config, ...JSON.parse(saved) };
      }
      const savedMap = localStorage.getItem(this.MAP_STORAGE_KEY);
      if (savedMap) {
        this.driveFileIdMap = JSON.parse(savedMap);
      }
    } catch (e) {
      console.warn('画像設定の読み込みをスキップしました:', e);
    }
  }

  saveConfig(partial) {
    this.config = { ...this.config, ...partial };
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.config));
    } catch (e) {
      console.warn('画像設定の保存に失敗:', e);
    }
  }

  saveDriveMap(mapObj) {
    this.driveFileIdMap = mapObj || {};
    try {
      localStorage.setItem(this.MAP_STORAGE_KEY, JSON.stringify(this.driveFileIdMap));
    } catch (e) {
      console.warn('Driveマップのローカル保存容量超過（メモリ上では有効です）:', e);
    }
  }

  /**
   * Googleドライブの共有URLからファイルIDを抽出し、imgタグで直接表示できるURLへ変換
   */
  extractDriveFileId(input) {
    if (!input || typeof input !== 'string') return null;
    const trimmed = input.trim();

    // https://drive.google.com/file/d/FILE_ID/view...
    let m = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]{15,})/);
    if (m) return m[1];

    // https://drive.google.com/open?id=FILE_ID or uc?id=FILE_ID or thumbnail?id=FILE_ID
    m = trimmed.match(/[?&]id=([a-zA-Z0-9_-]{15,})/);
    if (m) return m[1];

    // https://lh3.googleusercontent.com/d/FILE_ID
    m = trimmed.match(/lh3\.googleusercontent\.com\/d\/([a-zA-Z0-9_-]{15,})/);
    if (m) return m[1];

    // Drive ID単体と思われる文字列（スラッシュやドットを含まず25文字以上）
    if (/^[a-zA-Z0-9_-]{25,60}$/.test(trimmed) && !trimmed.includes('hBP') && !trimmed.includes('hSD')) {
      return trimmed;
    }
    return null;
  }

  buildDriveImageUrl(fileId, fallbackMode = false) {
    if (!fileId) return '';
    const useThumb = fallbackMode
      ? this.config.driveImageFormat === 'lh3'
      : this.config.driveImageFormat === 'thumbnail';
    if (useThumb) {
      return `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w1000`;
    }
    return `https://lh3.googleusercontent.com/d/${encodeURIComponent(fileId)}=w800`;
  }

  normalizeCustomUrl(url) {
    if (!url || typeof url !== 'string') return '';
    const trimmed = url.trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('data:') || trimmed.startsWith('blob:')) return trimmed;
    const driveId = this.extractDriveFileId(trimmed);
    if (driveId) return this.buildDriveImageUrl(driveId, false);
    return trimmed;
  }

  /**
   * カード番号の候補キー一覧を生成（例: hBP06-006_0 -> hBP06-006_0, hBP06-006_0.png, hBP06-006, hBP06-006_1 等）
   */
  getCandidateKeys(cardId) {
    if (!cardId) return [];
    const clean = cardId.trim().replace(/\.[^.]+$/, '');
    const short = clean.replace(/_\d+$/, '');
    const keys = [clean, `${clean}.png`, `${clean}.jpg`, `${clean}.webp`];
    if (short !== clean) {
      keys.push(short, `${short}_0`, `${short}_1`, `${short}_0.png`, `${short}_1.png`);
    } else {
      keys.push(`${clean}_0`, `${clean}_1`, `${clean}_0.png`, `${clean}_1.png`);
    }
    return keys;
  }

  /**
   * カード番号と任意カスタムURLから表示用URLとフォールバックURLを返す
   */
  resolveCardImage(cardId, customUrl = '') {
    // 1. 個別カスタムURL優先
    if (customUrl && customUrl.trim()) {
      const driveId = this.extractDriveFileId(customUrl);
      if (driveId) {
        return {
          src: this.buildDriveImageUrl(driveId, false),
          fallbackSrc: this.buildDriveImageUrl(driveId, true),
          source: 'drive-url'
        };
      }
      return { src: customUrl.trim(), fallbackSrc: '', source: 'custom-url' };
    }

    if (!cardId || !cardId.trim()) {
      return { src: '', fallbackSrc: '', source: 'empty' };
    }

    const candidates = this.getCandidateKeys(cardId);

    // 2. ローカルフォルダ読込（Blob URL）
    for (const k of candidates) {
      if (this.localBlobMap.has(k)) {
        return { src: this.localBlobMap.get(k), fallbackSrc: '', source: 'local-folder' };
      }
      const lower = k.toLowerCase();
      if (this.localBlobMap.has(lower)) {
        return { src: this.localBlobMap.get(lower), fallbackSrc: '', source: 'local-folder' };
      }
    }

    // 3. Googleドライブ連携マップ（GAS / JSON / Drive API）
    for (const k of candidates) {
      if (this.driveFileIdMap[k]) {
        const fid = this.driveFileIdMap[k];
        return {
          src: this.buildDriveImageUrl(fid, false),
          fallbackSrc: this.buildDriveImageUrl(fid, true),
          source: 'drive-map'
        };
      }
    }

    // 4. 自前ホスト相対パス / CDNベースURL
    if (this.config.baseUrl) {
      const base = this.config.baseUrl.endsWith('/') ? this.config.baseUrl : this.config.baseUrl + '/';
      const fileName = /\.(png|jpg|jpeg|webp)$/i.test(cardId.trim())
        ? cardId.trim()
        : `${cardId.trim()}${this.config.defaultExt || '.png'}`;
      return {
        src: `${base}${fileName}`,
        fallbackSrc: '',
        source: 'base-url'
      };
    }

    return { src: '', fallbackSrc: '', source: 'none' };
  }

  /**
   * ローカルフォルダ選択（<input type="file" webkitdirectory>）のFileListを取り込む
   */
  loadFromLocalFiles(fileList) {
    let count = 0;
    for (const file of Array.from(fileList)) {
      if (!file.type.startsWith('image/') && !/\.(png|jpe?g|webp)$/i.test(file.name)) continue;
      const url = URL.createObjectURL(file);
      const base = file.name.replace(/\.[^.]+$/, '');
      const short = base.replace(/_\d+$/, '');

      this.localBlobMap.set(file.name, url);
      this.localBlobMap.set(file.name.toLowerCase(), url);
      this.localBlobMap.set(base, url);
      this.localBlobMap.set(base.toLowerCase(), url);
      if (!this.localBlobMap.has(short)) {
        this.localBlobMap.set(short, url);
        this.localBlobMap.set(short.toLowerCase(), url);
      }
      count++;
    }
    return count;
  }

  /**
   * drive-image-map.json（GAS生成JSON等）を取り込む
   */
  loadFromDriveMapJson(jsonObj) {
    const raw = jsonObj && jsonObj.files ? jsonObj.files : jsonObj;
    if (!raw || typeof raw !== 'object') {
      throw new Error('有効な画像マップJSON形式ではありません。');
    }
    const normalized = {};
    let count = 0;
    for (const [k, v] of Object.entries(raw)) {
      if (typeof v !== 'string') continue;
      const fid = this.extractDriveFileId(v) || v.trim();
      const base = k.replace(/\.[^.]+$/, '');
      const short = base.replace(/_\d+$/, '');
      normalized[k] = fid;
      normalized[base] = fid;
      if (!normalized[short]) normalized[short] = fid;
      count++;
    }
    this.saveDriveMap(normalized);
    return count;
  }

  /**
   * GAS WebアプリURLからフォルダ内画像マップを取得
   */
  async fetchFromGasEndpoint(gasUrl) {
    const url = (gasUrl || '').trim();
    if (!url) throw new Error('GAS WebアプリURLを入力してください。');
    const res = await fetch(url);
    if (!res.ok) throw new Error(`GAS取得エラー (HTTP ${res.status})`);
    const data = await res.json();
    if (data.error) throw new Error(data.error);
    this.saveConfig({ gasEndpointUrl: url });
    return this.loadFromDriveMapJson(data);
  }

  /**
   * Google Drive API v3 を使って公開フォルダから全画像IDをページネーション取得
   */
  async fetchFromDriveApi(folderId, apiKey) {
    const fid = (folderId || '').trim();
    const key = (apiKey || '').trim();
    if (!fid || !key) {
      throw new Error('フォルダIDとGoogle Drive APIキーの両方を入力してください。');
    }

    const map = {};
    let pageToken = '';
    let total = 0;

    do {
      const q = encodeURIComponent(`'${fid}' in parents and mimeType contains 'image/' and trashed = false`);
      const fields = encodeURIComponent('nextPageToken,files(id,name)');
      let endpoint = `https://www.googleapis.com/drive/v3/files?q=${q}&fields=${fields}&pageSize=1000&key=${encodeURIComponent(key)}`;
      if (pageToken) endpoint += `&pageToken=${encodeURIComponent(pageToken)}`;

      const res = await fetch(endpoint);
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`Drive APIエラー (${res.status}): ${errText.slice(0, 180)}`);
      }
      const data = await res.json();
      for (const f of (data.files || [])) {
        const base = f.name.replace(/\.[^.]+$/, '');
        const short = base.replace(/_\d+$/, '');
        map[f.name] = f.id;
        map[base] = f.id;
        if (!map[short]) map[short] = f.id;
        total++;
      }
      pageToken = data.nextPageToken || '';
    } while (pageToken);

    this.saveConfig({ driveFolderId: fid, driveApiKey: key });
    this.saveDriveMap(map);
    return total;
  }

  getStatusSummary() {
    const localCount = Math.floor(this.localBlobMap.size / 2);
    const driveCount = Object.keys(this.driveFileIdMap).length;
    if (localCount > 0) return `ローカル画像読込済（約${localCount}件）`;
    if (driveCount > 0) return `Googleドライブ連携済（${driveCount}キー）`;
    return `標準パス参照 (${this.config.baseUrl})`;
  }
}

window.HOCGImageLoader = HOCGImageLoader;
