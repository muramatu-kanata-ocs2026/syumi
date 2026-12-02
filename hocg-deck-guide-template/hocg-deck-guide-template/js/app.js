/**
 * hololive OFFICIAL CARD GAME 解説資料テンプレート Webアプリ本体
 */

(function () {
  const DATA_STORAGE_KEY = 'hocg_guide_active_data_v1';

  const loader = new window.HOCGImageLoader();
  let guideData = loadInitialData();
  let activeTab = 'overview';
  let activeTurnIndex = 0;
  let activeEditorTab = 'meta';

  // ---------------- Utilities ----------------
  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function loadInitialData() {
    try {
      const saved = localStorage.getItem(DATA_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('保存データの復元に失敗:', e);
    }
    return deepClone(window.HOCG_PRESETS.moona);
  }

  function persistData() {
    try {
      localStorage.setItem(DATA_STORAGE_KEY, JSON.stringify(guideData));
    } catch (e) {
      console.warn('自動保存スキップ:', e);
    }
  }

  // ---------------- Card Image Rendering Helper ----------------
  function createCardVisualHtml(cardId, name, customImageUrl = '', extraAttrs = '') {
    const resolved = loader.resolveCardImage(cardId, customImageUrl);
    const safeName = escapeHtml(name || cardId || 'カード未設定');
    const safeId = escapeHtml(cardId || '未設定');
    const backUrl = escapeHtml(loader.config.cardBackUrl);

    if (!resolved.src) {
      return `
        <div class="card-art-frame" ${extraAttrs}>
          <div class="card-placeholder" style="background-image:url('${backUrl}')">
            <div class="card-placeholder-inner">
              <div class="card-placeholder-id">${safeId}</div>
              <div class="card-placeholder-name">${safeName}</div>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="card-art-frame" data-zoom-src="${escapeHtml(resolved.src)}" data-zoom-caption="${safeName} (${safeId})" ${extraAttrs}>
        <img
          src="${escapeHtml(resolved.src)}"
          alt="${safeName}"
          loading="lazy"
          data-fallback="${escapeHtml(resolved.fallbackSrc || '')}"
          data-card-id="${safeId}"
          data-card-name="${safeName}"
          onerror="window.__hocgHandleImgError(this)"
        />
      </div>
    `;
  }

  window.__hocgHandleImgError = function (img) {
    const fallback = img.getAttribute('data-fallback');
    if (fallback && img.getAttribute('data-tried-fallback') !== '1') {
      img.setAttribute('data-tried-fallback', '1');
      img.src = fallback;
      return;
    }
    const frame = img.parentElement;
    if (!frame) return;
    frame.removeAttribute('data-zoom-src');
    const cid = escapeHtml(img.getAttribute('data-card-id') || '');
    const cname = escapeHtml(img.getAttribute('data-card-name') || '');
    const backUrl = escapeHtml(loader.config.cardBackUrl);
    frame.innerHTML = `
      <div class="card-placeholder" style="background-image:url('${backUrl}')">
        <div class="card-placeholder-inner">
          <div class="card-placeholder-id">${cid}</div>
          <div class="card-placeholder-name">${cname}</div>
        </div>
      </div>
    `;
  };

  // ---------------- Render All Views ----------------
  function renderAll() {
    document.body.setAttribute('data-theme', guideData.meta.themeColor || 'blue');
    document.getElementById('headerTitle').textContent = guideData.meta.title || 'hololive OCG 解説資料';
    document.getElementById('imageSourceStatus').textContent = loader.getStatusSummary();

    renderOverview();
    renderCardSections();
    renderBoardView();
    renderDeckView();
    if (activeTab === 'editor') renderEditor();

    persistData();
  }

  // 1. Overview
  function renderOverview() {
    const m = guideData.meta;
    const panel = document.getElementById('panel-overview');

    const tagsHtml = (m.tags || []).map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('');
    const strengthsHtml = (m.strengths || []).map(s => `<li>${escapeHtml(s)}</li>`).join('');
    const cautionsHtml = (m.cautions || []).map(s => `<li>${escapeHtml(s)}</li>`).join('');
    const planHtml = (m.gameplan || []).map(s => `<li>${escapeHtml(s)}</li>`).join('');

    panel.innerHTML = `
      <div class="hero-card">
        <div class="hero-oshi-wrap">
          <div class="hero-oshi-card">
            ${createCardVisualHtml(m.oshiCardId, m.title + '（推し）')}
          </div>
          <div class="card-id-caption">${escapeHtml(m.oshiCardId || '推しカード番号未設定')}</div>
        </div>
        <div class="hero-content">
          <h1 class="hero-title">${escapeHtml(m.title)}</h1>
          <p class="hero-subtitle">${escapeHtml(m.subtitle)}</p>
          <div class="tag-row">${tagsHtml}</div>
          <div class="overview-text">${escapeHtml(m.overview)}</div>
          <div style="display:flex; flex-wrap:wrap; gap:10px;">
            <button class="btn btn-primary" onclick="window.__hocgSwitchTab('cards')">カード性能解説を見る →</button>
            <button class="btn" onclick="window.__hocgSwitchTab('board')">ターン別盤面展開を見る →</button>
            <button class="btn" onclick="window.__hocgSwitchTab('editor')">このテンプレートを編集</button>
          </div>
        </div>
      </div>

      <div class="info-grid-3">
        <div class="info-box">
          <h3>✦ デッキの強み</h3>
          <ul>${strengthsHtml || '<li>未設定</li>'}</ul>
        </div>
        <div class="info-box warn">
          <h3>⚠ プレイング注意点</h3>
          <ul>${cautionsHtml || '<li>未設定</li>'}</ul>
        </div>
        <div class="info-box plan">
          <h3>▸ 基本ゲームプラン</h3>
          <ol>${planHtml || '<li>未設定</li>'}</ol>
        </div>
      </div>
    `;
  }

  // 2. Card Performance Guide
  function renderCardSections() {
    const panel = document.getElementById('panel-cards');
    if (!guideData.cardSections || guideData.cardSections.length === 0) {
      panel.innerHTML = `<div class="editor-card"><p>カード解説セクションがまだありません。「テンプレート編集」から追加してください。</p></div>`;
      return;
    }

    panel.innerHTML = guideData.cardSections.map(sec => {
      const cardsHtml = (sec.cards || []).map(c => {
        const abilitiesHtml = (c.abilities || []).map(ab => `
          <div class="ability-block">
            <div class="ability-head">
              <span class="ability-type">${escapeHtml(ab.type)}</span>
              <span class="ability-name">${escapeHtml(ab.name)}</span>
            </div>
            <p class="ability-text">${escapeHtml(ab.text)}</p>
          </div>
        `).join('');

        return `
          <article class="card-guide-item">
            <div class="card-guide-visual">
              ${createCardVisualHtml(c.cardId, c.name, c.customImageUrl)}
              <div class="card-id-caption">${escapeHtml(c.cardId || '画像URL指定')}</div>
            </div>
            <div>
              <div class="card-guide-meta">
                <span class="badge badge-accent">${escapeHtml(c.category)}</span>
                ${c.stat ? `<span class="badge badge-stat">${escapeHtml(c.stat)}</span>` : ''}
                ${c.role ? `<span class="badge">${escapeHtml(c.role)}</span>` : ''}
              </div>
              <h3 class="card-guide-name">${escapeHtml(c.name)}</h3>
              <div class="ability-list">${abilitiesHtml}</div>
              ${c.note ? `<div class="card-note">${escapeHtml(c.note)}</div>` : ''}
            </div>
          </article>
        `;
      }).join('');

      return `
        <div class="section-header">
          <h2 class="section-title">${escapeHtml(sec.title)}</h2>
          <p class="section-desc">${escapeHtml(sec.description || '')}</p>
        </div>
        <div class="cards-grid">${cardsHtml}</div>
      `;
    }).join('');
  }

  // 3. Turn-by-Turn Board Simulator
  function renderBoardSlot(slotData, slotTitle) {
    if (!slotData || (!slotData.cardId && !slotData.name)) {
      return `
        <div class="board-slot">
          <div class="slot-frame">
            <span style="font-size:11px; color:var(--text-dim); text-align:center;">${escapeHtml(slotTitle)}</span>
          </div>
          <div class="slot-caption" style="color:var(--text-dim);">${escapeHtml(slotTitle)}</div>
        </div>
      `;
    }

    const stackClass = slotData.stack >= 3 ? 'stack-3' : (slotData.stack === 2 ? 'stack-2' : '');
    const restedClass = slotData.rested ? 'rested' : '';
    const badges = `
      <div class="slot-badges">
        ${slotData.yells > 0 ? `<span class="yell-badge">⚡${slotData.yells}</span>` : ''}
        ${slotData.rested ? `<span class="rest-badge">お休み</span>` : ''}
      </div>
    `;

    return `
      <div class="board-slot">
        <div class="slot-frame filled ${stackClass}">
          ${badges}
          <div class="slot-card-inner ${restedClass}">
            ${createCardVisualHtml(slotData.cardId, slotData.name, slotData.customImageUrl)}
          </div>
        </div>
        <div class="slot-caption">${escapeHtml(slotData.name || slotData.cardId)}</div>
        ${slotData.note ? `<div class="slot-subnote">${escapeHtml(slotData.note)}</div>` : ''}
      </div>
    `;
  }

  function renderBoardView() {
    const panel = document.getElementById('panel-board');
    const turns = guideData.turns || [];
    if (turns.length === 0) {
      panel.innerHTML = `<div class="editor-card"><p>盤面ターンが登録されていません。「テンプレート編集」から追加してください。</p></div>`;
      return;
    }

    if (activeTurnIndex >= turns.length) activeTurnIndex = turns.length - 1;
    if (activeTurnIndex < 0) activeTurnIndex = 0;
    const t = turns[activeTurnIndex];
    const counts = t.counts || { life: 5, holopower: 0, deck: 40, yellDeck: 18, archive: 0 };
    const b = t.board || {};
    const back = Array.isArray(b.back) ? b.back : [null, null, null, null, null];
    while (back.length < 5) back.push(null);

    const pillsHtml = turns.map((turn, idx) => `
      <button class="turn-pill ${idx === activeTurnIndex ? 'active' : ''}" data-turn-idx="${idx}">
        ${escapeHtml(turn.label || `Turn ${idx + 1}`)}
      </button>
    `).join('');

    const lifeBars = Array.from({ length: Math.max(0, Math.min(6, counts.life || 0)) })
      .map(() => `<div class="life-bar"></div>`).join('');

    const backUrl = escapeHtml(loader.config.cardBackUrl);
    const archiveVisual = b.archiveTop && (b.archiveTop.cardId || b.archiveTop.name)
      ? `<div style="width:82px;">${createCardVisualHtml(b.archiveTop.cardId, b.archiveTop.name, b.archiveTop.customImageUrl)}</div>`
      : `<div class="zone-count">${counts.archive ?? 0}</div>`;

    panel.innerHTML = `
      <div class="turn-stepper">
        <div class="turn-pills">${pillsHtml}</div>
        <div style="display:flex; gap:8px;">
          <button class="btn" id="btnPrevTurn" ${activeTurnIndex === 0 ? 'disabled' : ''}>← 前のターン</button>
          <button class="btn btn-primary" id="btnNextTurn" ${activeTurnIndex === turns.length - 1 ? 'disabled' : ''}>次のターン →</button>
        </div>
      </div>

      <div class="playmat-shell">
        <div class="playmat-grid">
          <!-- 左列: ライフ / エールデッキ -->
          <div class="mat-side-col">
            <div class="zone-box">
              <div class="zone-label">ライフ</div>
              <div class="life-stack">${lifeBars}</div>
              <div class="zone-count">${counts.life ?? 5}</div>
            </div>
            <div class="zone-box">
              <div class="zone-label">エールデッキ</div>
              <div class="deck-thumb"><img src="${backUrl}" alt="エールデッキ" /></div>
              <div class="zone-count">${counts.yellDeck ?? 20}</div>
            </div>
          </div>

          <!-- 中央: コラボ・センター・推し / バックステージ5枠 -->
          <div class="mat-center-col">
            <div class="front-row">
              ${renderBoardSlot(b.collab, 'コラボポジション')}
              ${renderBoardSlot(b.center, 'センターポジション')}
              ${renderBoardSlot(b.oshi, '推しポジション')}
            </div>

            <div class="stage-divider">ステージ（バックポジション / 最大5枠）</div>

            <div class="back-row">
              ${back.slice(0, 5).map((slot, i) => renderBoardSlot(slot, `バック ${i + 1}`)).join('')}
            </div>
          </div>

          <!-- 右列: ホロパワー / デッキ / アーカイブ -->
          <div class="mat-side-col">
            <div class="zone-box" style="min-height:90px;">
              <div class="zone-label">ホロパワー</div>
              <div class="zone-count">${counts.holopower ?? 0}</div>
            </div>
            <div class="zone-box">
              <div class="zone-label">デッキ</div>
              <div class="deck-thumb"><img src="${backUrl}" alt="デッキ" /></div>
              <div class="zone-count">${counts.deck ?? 50}</div>
            </div>
            <div class="zone-box">
              <div class="zone-label">アーカイブ (${counts.archive ?? 0})</div>
              ${archiveVisual}
            </div>
          </div>
        </div>
      </div>

      <div class="turn-explain-box">
        <h3>${escapeHtml(t.title)}</h3>
        <p>${escapeHtml(t.summary)}</p>
        <ul>
          ${(t.points || []).map(p => `<li>${escapeHtml(p)}</li>`).join('')}
        </ul>
      </div>
    `;

    panel.querySelectorAll('.turn-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTurnIndex = Number(btn.dataset.turnIdx);
        renderBoardView();
      });
    });

    const prevBtn = document.getElementById('btnPrevTurn');
    const nextBtn = document.getElementById('btnNextTurn');
    if (prevBtn) prevBtn.onclick = () => { if (activeTurnIndex > 0) { activeTurnIndex--; renderBoardView(); } };
    if (nextBtn) nextBtn.onclick = () => { if (activeTurnIndex < turns.length - 1) { activeTurnIndex++; renderBoardView(); } };
  }

  // 4. Deck List View (supports importing hololive OCG deck JSON!)
  function renderDeckView() {
    const panel = document.getElementById('panel-deck');
    const dl = guideData.deckList || { oshiCardNumber: '', mainDeck: [], yellDeck: [], note: '' };
    const mainTotal = (dl.mainDeck || []).reduce((sum, x) => sum + (Number(x.count) || 0), 0);
    const yellTotal = (dl.yellDeck || []).reduce((sum, x) => sum + (Number(x.count) || 0), 0);

    const mainCardsHtml = (dl.mainDeck || []).map(item => `
      <div class="deck-card-tile">
        ${createCardVisualHtml(item.cardId, item.name || item.cardId)}
        <span class="deck-count-pill">×${item.count}</span>
        <div class="deck-card-label" title="${escapeHtml(item.name || item.cardId)}">${escapeHtml(item.name || item.cardId)}</div>
        <div class="card-id-caption">${escapeHtml(item.cardId)}</div>
      </div>
    `).join('');

    const yellCardsHtml = (dl.yellDeck || []).map(item => `
      <div class="deck-card-tile">
        ${createCardVisualHtml(item.cardId, item.name || item.cardId)}
        <span class="deck-count-pill">×${item.count}</span>
        <div class="deck-card-label">${escapeHtml(item.name || item.cardId)}</div>
        <div class="card-id-caption">${escapeHtml(item.cardId)}</div>
      </div>
    `).join('');

    panel.innerHTML = `
      <div class="deck-toolbar">
        <div>
          <strong style="font-size:15px;">デッキ構成</strong>
          <span style="margin-left:12px; font-size:13px; color:var(--accent-1);">メイン ${mainTotal}枚 ／ エール ${yellTotal}枚</span>
          ${dl.note ? `<div style="font-size:12px; color:var(--text-muted); margin-top:4px;">${escapeHtml(dl.note)}</div>` : ''}
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <label class="btn btn-primary">
            デッキJSON読込（oshiCardNumber形式対応）
            <input type="file" id="inputDeckRecipeJson" accept=".json" hidden />
          </label>
        </div>
      </div>

      <div class="section-header">
        <h2 class="section-title">推しホロメン</h2>
      </div>
      <div class="deck-grid" style="grid-template-columns: 170px;">
        <div class="deck-card-tile">
          ${createCardVisualHtml(dl.oshiCardNumber || guideData.meta.oshiCardId, '推しホロメン')}
          <div class="card-id-caption">${escapeHtml(dl.oshiCardNumber || guideData.meta.oshiCardId || '未設定')}</div>
        </div>
      </div>

      <div class="section-header">
        <h2 class="section-title">メインデッキ（${mainTotal}枚）</h2>
      </div>
      <div class="deck-grid">${mainCardsHtml || '<p style="color:var(--text-muted);">未登録です。</p>'}</div>

      <div class="section-header">
        <h2 class="section-title">エールデッキ（${yellTotal}枚）</h2>
      </div>
      <div class="deck-grid">${yellCardsHtml || '<p style="color:var(--text-muted);">未登録です。</p>'}</div>
    `;

    const recipeInput = document.getElementById('inputDeckRecipeJson');
    if (recipeInput) {
      recipeInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            importHolocaDeckJson(parsed, file.name);
          } catch (err) {
            showToast('デッキJSONの読み込みに失敗しました: ' + err.message);
          }
        };
        reader.readAsText(file);
      });
    }
  }

  /**
   * { oshiCardNumber, mainDeckCardNumbers: [...], yellDeckCardNumbers: [...] } 形式を取り込む
   */
  function importHolocaDeckJson(obj, fileName = '') {
    if (!obj || !Array.isArray(obj.mainDeckCardNumbers)) {
      throw new Error('mainDeckCardNumbers 配列が見つかりません。');
    }

    const groupCounts = (arr) => {
      const map = new Map();
      for (const code of arr) {
        map.set(code, (map.get(code) || 0) + 1);
      }
      return Array.from(map.entries()).map(([cardId, count]) => ({
        cardId,
        name: cardId,
        count
      }));
    };

    guideData.deckList = {
      oshiCardNumber: obj.oshiCardNumber || guideData.meta.oshiCardId,
      mainDeck: groupCounts(obj.mainDeckCardNumbers),
      yellDeck: groupCounts(obj.yellDeckCardNumbers || []),
      note: `${fileName} からインポート済み`
    };
    if (obj.oshiCardNumber && !guideData.meta.oshiCardId) {
      guideData.meta.oshiCardId = obj.oshiCardNumber;
    }
    renderAll();
    showToast(`デッキレシピ（${fileName}）を読み込みました！`);
  }

  // 5. Template Editor View
  function renderEditor() {
    const panel = document.getElementById('panel-editor');

    panel.innerHTML = `
      <div class="editor-layout">
        <aside class="editor-sidebar">
          <button class="editor-nav-btn ${activeEditorTab === 'meta' ? 'active' : ''}" data-etab="meta">1. 表紙・テーマ・概要</button>
          <button class="editor-nav-btn ${activeEditorTab === 'cards' ? 'active' : ''}" data-etab="cards">2. カード性能解説</button>
          <button class="editor-nav-btn ${activeEditorTab === 'board' ? 'active' : ''}" data-etab="board">3. 盤面展開ターン</button>
          <button class="editor-nav-btn ${activeEditorTab === 'presets' ? 'active' : ''}" data-etab="presets">4. テンプレート切替・出力</button>
        </aside>
        <div id="editorContentArea"></div>
      </div>
    `;

    panel.querySelectorAll('.editor-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeEditorTab = btn.dataset.etab;
        renderEditor();
      });
    });

    const area = document.getElementById('editorContentArea');
    if (activeEditorTab === 'meta') renderMetaEditor(area);
    if (activeEditorTab === 'cards') renderCardsEditor(area);
    if (activeEditorTab === 'board') renderBoardEditor(area);
    if (activeEditorTab === 'presets') renderPresetsEditor(area);
  }

  function renderMetaEditor(area) {
    const m = guideData.meta;
    area.innerHTML = `
      <div class="editor-card">
        <h3>基本情報・テーマカラー設定</h3>
        <div class="form-grid-2">
          <div class="form-group">
            <label>解説資料タイトル</label>
            <input class="form-control" id="edTitle" value="${escapeHtml(m.title)}" />
          </div>
          <div class="form-group">
            <label>テーマカラー（推しカラーに合わせて変更）</label>
            <select class="form-control" id="edTheme">
              <option value="blue" ${m.themeColor === 'blue' ? 'selected' : ''}>青（ムーナ・すいせい等）</option>
              <option value="green" ${m.themeColor === 'green' ? 'selected' : ''}>緑（イオフィ・ぺこら等）</option>
              <option value="red" ${m.themeColor === 'red' ? 'selected' : ''}>赤（マリン・キアラ等）</option>
              <option value="white" ${m.themeColor === 'white' ? 'selected' : ''}>白（かなた・フブキ等）</option>
              <option value="purple" ${m.themeColor === 'purple' ? 'selected' : ''}>紫（おかゆ・ラプラス等）</option>
              <option value="yellow" ${m.themeColor === 'yellow' ? 'selected' : ''}>黄（ころね・わため等）</option>
            </select>
          </div>
          <div class="form-group">
            <label>推しカード番号（例: hBP06-006_0）</label>
            <input class="form-control" id="edOshiId" value="${escapeHtml(m.oshiCardId)}" />
          </div>
          <div class="form-group">
            <label>タグ（カンマ区切り）</label>
            <input class="form-control" id="edTags" value="${escapeHtml((m.tags || []).join(', '))}" />
          </div>
        </div>
        <div class="form-group">
          <label>サブタイトル</label>
          <input class="form-control" id="edSubtitle" value="${escapeHtml(m.subtitle)}" />
        </div>
        <div class="form-group">
          <label>デッキ概要</label>
          <textarea class="form-control" id="edOverview">${escapeHtml(m.overview)}</textarea>
        </div>
        <div class="form-group">
          <label>デッキの強み（1行につき1項目）</label>
          <textarea class="form-control" id="edStrengths">${escapeHtml((m.strengths || []).join('\n'))}</textarea>
        </div>
        <div class="form-group">
          <label>プレイング注意点（1行につき1項目）</label>
          <textarea class="form-control" id="edCautions">${escapeHtml((m.cautions || []).join('\n'))}</textarea>
        </div>
        <div class="form-group">
          <label>基本ゲームプラン（1行につき1ステップ）</label>
          <textarea class="form-control" id="edGameplan">${escapeHtml((m.gameplan || []).join('\n'))}</textarea>
        </div>
        <button class="btn btn-primary" id="btnSaveMeta">基本情報を反映</button>
      </div>
    `;

    document.getElementById('btnSaveMeta').onclick = () => {
      guideData.meta.title = document.getElementById('edTitle').value.trim();
      guideData.meta.themeColor = document.getElementById('edTheme').value;
      guideData.meta.oshiCardId = document.getElementById('edOshiId').value.trim();
      guideData.meta.subtitle = document.getElementById('edSubtitle').value.trim();
      guideData.meta.overview = document.getElementById('edOverview').value.trim();
      guideData.meta.tags = document.getElementById('edTags').value.split(',').map(s => s.trim()).filter(Boolean);
      guideData.meta.strengths = document.getElementById('edStrengths').value.split('\n').map(s => s.trim()).filter(Boolean);
      guideData.meta.cautions = document.getElementById('edCautions').value.split('\n').map(s => s.trim()).filter(Boolean);
      guideData.meta.gameplan = document.getElementById('edGameplan').value.split('\n').map(s => s.trim()).filter(Boolean);
      renderAll();
      showToast('基本情報とテーマカラーを反映しました！');
    };
  }

  function renderCardsEditor(area) {
    const sectionsHtml = (guideData.cardSections || []).map((sec, sIdx) => {
      const cardsHtml = (sec.cards || []).map((c, cIdx) => `
        <div class="sub-item-box">
          <div class="sub-item-head">
            <strong>カード ${cIdx + 1}: ${escapeHtml(c.name || '名称未設定')}</strong>
            <button class="btn btn-sm btn-danger" data-del-card="${sIdx}:${cIdx}">このカードを削除</button>
          </div>
          <div class="form-grid-2">
            <div class="form-group">
              <label>カード番号（Driveファイル名と一致: 例 hBP06-053_0）</label>
              <input class="form-control" data-card-field="cardId" data-pos="${sIdx}:${cIdx}" value="${escapeHtml(c.cardId)}" />
            </div>
            <div class="form-group">
              <label>個別Googleドライブ共有URL（任意・空欄ならカード番号で自動取得）</label>
              <input class="form-control" data-card-field="customImageUrl" data-pos="${sIdx}:${cIdx}" value="${escapeHtml(c.customImageUrl || '')}" placeholder="https://drive.google.com/file/d/.../view" />
            </div>
            <div class="form-group">
              <label>カード名</label>
              <input class="form-control" data-card-field="name" data-pos="${sIdx}:${cIdx}" value="${escapeHtml(c.name)}" />
            </div>
            <div class="form-group">
              <label>種別（推しホロメン / 2nd / 1stBuzz / サポート等）</label>
              <input class="form-control" data-card-field="category" data-pos="${sIdx}:${cIdx}" value="${escapeHtml(c.category)}" />
            </div>
            <div class="form-group">
              <label>ステータス（HP 200 / LIFE 5 / LIMITED等）</label>
              <input class="form-control" data-card-field="stat" data-pos="${sIdx}:${cIdx}" value="${escapeHtml(c.stat)}" />
            </div>
            <div class="form-group">
              <label>役割バッジ</label>
              <input class="form-control" data-card-field="role" data-pos="${sIdx}:${cIdx}" value="${escapeHtml(c.role)}" />
            </div>
          </div>
          <div class="form-group">
            <label>能力解説（1行につき「種別｜能力名｜効果説明」の形式で記入）</label>
            <textarea class="form-control" data-card-abilities="${sIdx}:${cIdx}">${escapeHtml((c.abilities || []).map(a => `${a.type}｜${a.name}｜${a.text}`).join('\n'))}</textarea>
          </div>
          <div class="form-group">
            <label>補足メモ・注意点</label>
            <input class="form-control" data-card-field="note" data-pos="${sIdx}:${cIdx}" value="${escapeHtml(c.note || '')}" />
          </div>
        </div>
      `).join('');

      return `
        <div class="editor-card">
          <div class="sub-item-head">
            <h3 style="margin:0;">セクション ${sIdx + 1}: ${escapeHtml(sec.title)}</h3>
            <div style="display:flex; gap:8px;">
              <button class="btn btn-sm btn-primary" data-add-card="${sIdx}">＋ カード追加</button>
              <button class="btn btn-sm btn-danger" data-del-sec="${sIdx}">セクション削除</button>
            </div>
          </div>
          <div class="form-grid-2">
            <div class="form-group">
              <label>セクションタイトル</label>
              <input class="form-control" data-sec-field="title" data-sidx="${sIdx}" value="${escapeHtml(sec.title)}" />
            </div>
            <div class="form-group">
              <label>説明文</label>
              <input class="form-control" data-sec-field="description" data-sidx="${sIdx}" value="${escapeHtml(sec.description || '')}" />
            </div>
          </div>
          ${cardsHtml}
        </div>
      `;
    }).join('');

    area.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button class="btn btn-primary" id="btnAddCardSection">＋ 新しいカード解説セクションを追加</button>
        <button class="btn btn-primary" id="btnApplyCardsEditor">編集内容をすべて反映</button>
      </div>
      ${sectionsHtml}
    `;

    const syncCardsFromDom = () => {
      area.querySelectorAll('[data-sec-field]').forEach(el => {
        const s = Number(el.dataset.sidx);
        guideData.cardSections[s][el.dataset.secField] = el.value;
      });
      area.querySelectorAll('[data-card-field]').forEach(el => {
        const [s, c] = el.dataset.pos.split(':').map(Number);
        guideData.cardSections[s].cards[c][el.dataset.cardField] = el.value;
      });
      area.querySelectorAll('[data-card-abilities]').forEach(el => {
        const [s, c] = el.dataset.cardAbilities.split(':').map(Number);
        const lines = el.value.split('\n').map(l => l.trim()).filter(Boolean);
        guideData.cardSections[s].cards[c].abilities = lines.map(line => {
          const parts = line.split(/[｜|]/);
          if (parts.length >= 3) {
            return { type: parts[0].trim(), name: parts[1].trim(), text: parts.slice(2).join('｜').trim() };
          }
          if (parts.length === 2) {
            return { type: parts[0].trim(), name: '', text: parts[1].trim() };
          }
          return { type: '能力', name: '', text: line };
        });
      });
    };

    document.getElementById('btnApplyCardsEditor').onclick = () => {
      syncCardsFromDom();
      renderAll();
      showToast('カード性能解説を更新しました！');
    };

    document.getElementById('btnAddCardSection').onclick = () => {
      syncCardsFromDom();
      guideData.cardSections.push({
        id: 'sec-' + Date.now(),
        title: '新しいセクション',
        description: '',
        cards: []
      });
      renderAll();
    };

    area.querySelectorAll('[data-add-card]').forEach(btn => {
      btn.onclick = () => {
        syncCardsFromDom();
        const sIdx = Number(btn.dataset.addCard);
        guideData.cardSections[sIdx].cards.push({
          cardId: '',
          customImageUrl: '',
          name: '新規カード',
          category: '1st ホロメン',
          stat: 'HP 120',
          role: '役割',
          abilities: [{ type: 'アーツ', name: 'アーツ名', text: '効果を入力' }],
          note: ''
        });
        renderAll();
      };
    });

    area.querySelectorAll('[data-del-card]').forEach(btn => {
      btn.onclick = () => {
        syncCardsFromDom();
        const [s, c] = btn.dataset.delCard.split(':').map(Number);
        guideData.cardSections[s].cards.splice(c, 1);
        renderAll();
      };
    });

    area.querySelectorAll('[data-del-sec]').forEach(btn => {
      btn.onclick = () => {
        syncCardsFromDom();
        guideData.cardSections.splice(Number(btn.dataset.delSec), 1);
        renderAll();
      };
    });
  }

  function renderBoardEditor(area) {
    const turns = guideData.turns || [];
    if (activeTurnIndex >= turns.length) activeTurnIndex = Math.max(0, turns.length - 1);
    const t = turns[activeTurnIndex];

    const slotEditorRow = (label, key, slot) => {
      const s = slot || { cardId: '', name: '', yells: 0, stack: 1, rested: false, note: '' };
      return `
        <div class="sub-item-box" style="padding:10px 12px;">
          <strong style="font-size:12.5px; color:var(--accent-1);">${label}</strong>
          <div style="display:grid; grid-template-columns: 1.2fr 1.2fr 70px 70px 95px 1.2fr; gap:8px; margin-top:6px;">
            <input class="form-control" data-slot="${key}" data-sf="cardId" value="${escapeHtml(s.cardId || '')}" placeholder="カード番号" />
            <input class="form-control" data-slot="${key}" data-sf="name" value="${escapeHtml(s.name || '')}" placeholder="表示名" />
            <input type="number" min="0" class="form-control" data-slot="${key}" data-sf="yells" value="${s.yells || 0}" title="エール枚数" />
            <input type="number" min="1" max="3" class="form-control" data-slot="${key}" data-sf="stack" value="${s.stack || 1}" title="重ね枚数(1〜3)" />
            <label style="display:flex; align-items:center; gap:5px; font-size:12px;">
              <input type="checkbox" data-slot="${key}" data-sf="rested" ${s.rested ? 'checked' : ''} /> お休み
            </label>
            <input class="form-control" data-slot="${key}" data-sf="note" value="${escapeHtml(s.note || '')}" placeholder="メモ（HP等）" />
          </div>
        </div>
      `;
    };

    const turnSelectOpts = turns.map((tr, i) => `<option value="${i}" ${i === activeTurnIndex ? 'selected' : ''}>${escapeHtml(tr.label)} - ${escapeHtml(tr.title)}</option>`).join('');

    if (!t) {
      area.innerHTML = `<div class="editor-card"><button class="btn btn-primary" id="btnAddFirstTurn">＋ 1ターン目を作成</button></div>`;
      document.getElementById('btnAddFirstTurn').onclick = () => {
        guideData.turns.push(deepClone(window.HOCG_PRESETS.blank.turns[0]));
        activeTurnIndex = 0;
        renderAll();
      };
      return;
    }

    const b = t.board || {};
    const back = Array.isArray(b.back) ? b.back : [null, null, null, null, null];
    while (back.length < 5) back.push(null);

    area.innerHTML = `
      <div class="editor-card">
        <div class="sub-item-head" style="flex-wrap:wrap;">
          <select class="form-control" id="selectEditTurn" style="max-width:340px;">${turnSelectOpts}</select>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-sm btn-primary" id="btnDuplicateTurn">このターンを複製して次を追加</button>
            <button class="btn btn-sm btn-danger" id="btnDeleteTurn">このターンを削除</button>
          </div>
        </div>

        <div class="form-grid-2">
          <div class="form-group">
            <label>ボタンラベル（例: Turn 1）</label>
            <input class="form-control" id="edTurnLabel" value="${escapeHtml(t.label)}" />
          </div>
          <div class="form-group">
            <label>ターン見出し</label>
            <input class="form-control" id="edTurnTitle" value="${escapeHtml(t.title)}" />
          </div>
        </div>
        <div class="form-group">
          <label>ターンの要約</label>
          <input class="form-control" id="edTurnSummary" value="${escapeHtml(t.summary)}" />
        </div>
        <div class="form-group">
          <label>動きのポイント（1行につき1項目）</label>
          <textarea class="form-control" id="edTurnPoints">${escapeHtml((t.points || []).join('\n'))}</textarea>
        </div>

        <div style="display:grid; grid-template-columns:repeat(5,1fr); gap:10px; margin-bottom:14px;">
          <div class="form-group"><label>ライフ</label><input type="number" class="form-control" id="cntLife" value="${t.counts?.life ?? 5}" /></div>
          <div class="form-group"><label>ホロパワー</label><input type="number" class="form-control" id="cntHolo" value="${t.counts?.holopower ?? 0}" /></div>
          <div class="form-group"><label>デッキ残</label><input type="number" class="form-control" id="cntDeck" value="${t.counts?.deck ?? 40}" /></div>
          <div class="form-group"><label>エール残</label><input type="number" class="form-control" id="cntYell" value="${t.counts?.yellDeck ?? 18}" /></div>
          <div class="form-group"><label>アーカイブ</label><input type="number" class="form-control" id="cntArch" value="${t.counts?.archive ?? 0}" /></div>
        </div>

        <div style="font-size:12px; color:var(--text-muted); margin-bottom:8px;">
          各スロット設定：左から［カード番号 / 表示名 / エール数 / 重ね枚数(1〜3) / お休み / メモ］（カード番号も表示名も空にすると空スロットになります）
        </div>
        ${slotEditorRow('推しポジション', 'oshi', b.oshi)}
        ${slotEditorRow('センターポジション', 'center', b.center)}
        ${slotEditorRow('コラボポジション', 'collab', b.collab)}
        ${slotEditorRow('アーカイブ先頭（任意）', 'archiveTop', b.archiveTop)}
        ${back.slice(0, 5).map((s, i) => slotEditorRow(`バックポジション ${i + 1}`, `back_${i}`, s)).join('')}

        <button class="btn btn-primary" id="btnSaveTurn">このターンの盤面を保存</button>
      </div>
    `;

    const collectTurnFromDom = () => {
      t.label = document.getElementById('edTurnLabel').value.trim();
      t.title = document.getElementById('edTurnTitle').value.trim();
      t.summary = document.getElementById('edTurnSummary').value.trim();
      t.points = document.getElementById('edTurnPoints').value.split('\n').map(s => s.trim()).filter(Boolean);
      t.counts = {
        life: Number(document.getElementById('cntLife').value),
        holopower: Number(document.getElementById('cntHolo').value),
        deck: Number(document.getElementById('cntDeck').value),
        yellDeck: Number(document.getElementById('cntYell').value),
        archive: Number(document.getElementById('cntArch').value)
      };

      const readSlot = (key) => {
        const inputs = area.querySelectorAll(`[data-slot="${key}"]`);
        const obj = {};
        inputs.forEach(el => {
          const sf = el.dataset.sf;
          if (el.type === 'checkbox') obj[sf] = el.checked;
          else if (el.type === 'number') obj[sf] = Number(el.value);
          else obj[sf] = el.value.trim();
        });
        if (!obj.cardId && !obj.name) return null;
        return obj;
      };

      t.board = {
        oshi: readSlot('oshi'),
        center: readSlot('center'),
        collab: readSlot('collab'),
        archiveTop: readSlot('archiveTop'),
        back: [0, 1, 2, 3, 4].map(i => readSlot(`back_${i}`))
      };
    };

    document.getElementById('selectEditTurn').onchange = (e) => {
      activeTurnIndex = Number(e.target.value);
      renderBoardEditor(area);
    };

    document.getElementById('btnSaveTurn').onclick = () => {
      collectTurnFromDom();
      renderAll();
      showToast(`${t.label} の盤面を更新しました！`);
    };

    document.getElementById('btnDuplicateTurn').onclick = () => {
      collectTurnFromDom();
      const cloned = deepClone(t);
      cloned.id = 'turn-' + Date.now();
      cloned.label = `Turn ${guideData.turns.length + 1}`;
      cloned.title = `${guideData.turns.length + 1}ターン目：`;
      guideData.turns.push(cloned);
      activeTurnIndex = guideData.turns.length - 1;
      renderAll();
      showToast('盤面を複製して新しいターンを追加しました！');
    };

    document.getElementById('btnDeleteTurn').onclick = () => {
      if (guideData.turns.length <= 1) {
        showToast('最低1つのターンが必要です。');
        return;
      }
      guideData.turns.splice(activeTurnIndex, 1);
      activeTurnIndex = Math.max(0, activeTurnIndex - 1);
      renderAll();
      showToast('ターンを削除しました。');
    };
  }

  function renderPresetsEditor(area) {
    area.innerHTML = `
      <div class="editor-card">
        <h3>テンプレートの切り替え・新規作成</h3>
        <p style="font-size:13.5px; color:var(--text-muted); margin-top:0;">
          別のデッキ（例：ぺこら、おかゆ、かなた、フワモコ等）の解説資料を新しく作りたい場合は、「白紙テンプレートを読み込む」を押してから編集し、右上の「JSON保存」でデッキごとのファイルとして保存してください。
        </p>
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:20px;">
          <button class="btn btn-primary" id="btnLoadBlank">白紙テンプレートを読み込む（新規作成）</button>
          <button class="btn" id="btnLoadMoona">ムーナ解説サンプルに戻す</button>
        </div>

        <h3>URLパラメータによる複数解説資料の運用ヒント</h3>
        <p style="font-size:13px; color:#cbd5e1;">
          保存したJSONを <code>data/</code> フォルダ（例：<code>data/pekora.json</code>）に配置し、
          公開URLの末尾に <code>?data=data/pekora.json</code> を付けてアクセスすると、同じWebアプリのまま別のデッキ解説資料を直接開けます！
        </p>
      </div>
    `;

    document.getElementById('btnLoadBlank').onclick = () => {
      if (!confirm('現在の編集内容を白紙テンプレートで上書きしますか？（必要に応じて先にJSON保存してください）')) return;
      guideData = deepClone(window.HOCG_PRESETS.blank);
      activeTurnIndex = 0;
      renderAll();
      showToast('白紙テンプレートを読み込みました！');
    };

    document.getElementById('btnLoadMoona').onclick = () => {
      if (!confirm('ムーナ解説サンプルに戻しますか？')) return;
      guideData = deepClone(window.HOCG_PRESETS.moona);
      activeTurnIndex = 0;
      renderAll();
      showToast('ムーナ解説サンプルを復元しました！');
    };
  }

  // ---------------- Tab & Navigation Handling ----------------
  function switchTab(tabName) {
    activeTab = tabName;
    document.querySelectorAll('.nav-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tabName));
    document.querySelectorAll('.view-panel').forEach(p => p.classList.toggle('active', p.id === `panel-${tabName}`));
    if (tabName === 'editor') renderEditor();
  }
  window.__hocgSwitchTab = switchTab;

  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Keyboard navigation for presentation feel
  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (activeTab === 'board') {
      if (e.key === 'ArrowRight' && activeTurnIndex < guideData.turns.length - 1) {
        activeTurnIndex++;
        renderBoardView();
      } else if (e.key === 'ArrowLeft' && activeTurnIndex > 0) {
        activeTurnIndex--;
        renderBoardView();
      }
    }
    if (e.key === 'Escape') {
      document.getElementById('imageSourceModal').classList.remove('open');
      document.getElementById('lightboxModal').classList.remove('open');
    }
  });

  // ---------------- Lightbox Zoom ----------------
  document.addEventListener('click', (e) => {
    const zoomTarget = e.target.closest('[data-zoom-src]');
    if (!zoomTarget) return;
    const src = zoomTarget.getAttribute('data-zoom-src');
    if (!src) return;
    document.getElementById('lightboxImg').src = src;
    document.getElementById('lightboxCaption').textContent = zoomTarget.getAttribute('data-zoom-caption') || '';
    document.getElementById('lightboxModal').classList.add('open');
  });

  document.getElementById('btnCloseLightbox').onclick = () => {
    document.getElementById('lightboxModal').classList.remove('open');
  };
  document.getElementById('lightboxModal').addEventListener('click', (e) => {
    if (e.target.id === 'lightboxModal') e.currentTarget.classList.remove('open');
  });

  // ---------------- Image Source Modal ----------------
  const imgModal = document.getElementById('imageSourceModal');
  document.getElementById('btnOpenImageModal').onclick = () => {
    document.getElementById('inputGasUrl').value = loader.config.gasEndpointUrl || '';
    document.getElementById('inputDriveFolderId').value = loader.config.driveFolderId || '';
    document.getElementById('inputDriveApiKey').value = loader.config.driveApiKey || '';
    document.getElementById('selectDriveFormat').value = loader.config.driveImageFormat || 'lh3';
    document.getElementById('inputBaseUrl').value = loader.config.baseUrl || './cards/';
    document.getElementById('inputDefaultExt').value = loader.config.defaultExt || '.png';
    imgModal.classList.add('open');
  };
  document.getElementById('btnCloseImageModal').onclick = () => imgModal.classList.remove('open');
  imgModal.addEventListener('click', (e) => {
    if (e.target.id === 'imageSourceModal') imgModal.classList.remove('open');
  });

  document.querySelectorAll('[data-imgtab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.imgtab;
      document.querySelectorAll('[data-imgtab]').forEach(b => b.classList.toggle('btn-primary', b === btn));
      document.querySelectorAll('.img-tab-pane').forEach(p => {
        p.style.display = p.id === `imgtab-${target}` ? 'block' : 'none';
      });
    });
  });

  // Local folder upload
  document.getElementById('inputLocalFolder').addEventListener('change', (e) => {
    const count = loader.loadFromLocalFiles(e.target.files);
    document.getElementById('localFolderResult').textContent = `${count} 枚の画像を読み込みました！`;
    renderAll();
    showToast(`ローカルフォルダから ${count} 枚のカード画像を読み込みました！`);
  });

  // GAS fetch
  document.getElementById('btnFetchGas').onclick = async () => {
    const url = document.getElementById('inputGasUrl').value;
    try {
      showToast('Googleドライブから画像一覧を取得中...');
      const count = await loader.fetchFromGasEndpoint(url);
      renderAll();
      showToast(`Googleドライブから ${count} 枚の画像を連携しました！`);
      imgModal.classList.remove('open');
    } catch (err) {
      showToast('連携エラー: ' + err.message);
    }
  };

  // drive-image-map.json file load
  document.getElementById('inputDriveMapJson').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const count = loader.loadFromDriveMapJson(JSON.parse(reader.result));
        renderAll();
        showToast(`Drive画像マップ（${count}件）を読み込みました！`);
        imgModal.classList.remove('open');
      } catch (err) {
        showToast('JSON読込エラー: ' + err.message);
      }
    };
    reader.readAsText(file);
  });

  // Drive API fetch
  document.getElementById('btnFetchDriveApi').onclick = async () => {
    const fid = document.getElementById('inputDriveFolderId').value;
    const key = document.getElementById('inputDriveApiKey').value;
    loader.saveConfig({ driveImageFormat: document.getElementById('selectDriveFormat').value });
    try {
      showToast('Drive APIから画像一覧を取得中...');
      const count = await loader.fetchFromDriveApi(fid, key);
      renderAll();
      showToast(`Googleドライブから ${count} 枚の画像を連携しました！`);
      imgModal.classList.remove('open');
    } catch (err) {
      showToast('APIエラー: ' + err.message);
    }
  };

  // Base Path save
  document.getElementById('btnSavePathConfig').onclick = () => {
    loader.saveConfig({
      baseUrl: document.getElementById('inputBaseUrl').value.trim() || './cards/',
      defaultExt: document.getElementById('inputDefaultExt').value.trim() || '.png'
    });
    renderAll();
    showToast('画像パス設定を保存しました！');
    imgModal.classList.remove('open');
  };

  // ---------------- Export / Import Guide JSON ----------------
  document.getElementById('btnExportJson').onclick = () => {
    const blob = new Blob([JSON.stringify(guideData, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    const safeTitle = (guideData.meta.title || 'hocg-guide').replace(/[\\/:*?"<>|]/g, '_');
    a.href = URL.createObjectURL(blob);
    a.download = `${safeTitle}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    showToast('解説資料JSONをダウンロードしました！');
  };

  document.getElementById('inputImportGuideJson').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed.mainDeckCardNumbers) {
          importHolocaDeckJson(parsed, file.name);
        } else if (parsed.meta && parsed.cardSections) {
          guideData = parsed;
          activeTurnIndex = 0;
          renderAll();
          showToast(`解説資料（${file.name}）を読み込みました！`);
        } else {
          throw new Error('対応していないJSON形式です。');
        }
      } catch (err) {
        showToast('読込エラー: ' + err.message);
      }
    };
    reader.readAsText(file);
  });

  // Fullscreen toggle
  document.getElementById('btnFullscreen').onclick = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  // ---------------- URL Query Loader (?data=data/xxx.json & ?map=data/drive-image-map.json) ----------------
  async function initFromQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const dataParam = params.get('data');
    const mapParam = params.get('map');

    if (mapParam) {
      try {
        const res = await fetch(mapParam);
        if (res.ok) loader.loadFromDriveMapJson(await res.json());
      } catch (e) {
        console.warn('URL指定のDriveマップ読込失敗:', e);
      }
    }

    if (dataParam) {
      try {
        const res = await fetch(dataParam);
        if (res.ok) {
          guideData = await res.json();
          activeTurnIndex = 0;
        }
      } catch (e) {
        console.warn('URL指定のデータ読込失敗:', e);
      }
    }
    renderAll();
  }

  initFromQueryParams();
})();
