// プリセットデータ（ローカルファイル直開きでもCORSエラーなく動作するようJSとして保持）
window.HOCG_PRESETS = {
  moona: {
  "version": "1.0",
  "meta": {
    "title": "ムーナ・ホシノヴァ 解説資料",
    "subtitle": "特殊ダメージ×ダメージ倍化で相手盤面を崩壊させる #ID1期生（AREA 15）構築",
    "author": "ホロカ解説テンプレート",
    "updatedAt": "2026-12-02",
    "themeColor": "blue",
    "oshiCardId": "hBP06-006_0",
    "tags": [
      "#ID",
      "#ID1期生",
      "#歌",
      "青×緑",
      "特殊ダメージ",
      "ダメージ倍化"
    ],
    "overview": "1stムーナ（ラピスラズリ）と1stイオフィ（絵の光が広がる）で序盤から高速にエールを供給し、1stBuzzムーナのギフト「新月」や2ndムーナのコラボエフェクト「星の運命」で相手の蓄積ダメージを一気に2倍へ跳ね上げる爆発力特化デッキです。",
    "strengths": [
      "特殊ダメージをトリガーに推しスキル「満月の輝き」でセンター＆コラボへ20点ずつ追撃できる",
      "1stBuzzムーナ「新月」＋2ndムーナ「星の運命」によるダメージ倍化コンボで高HPホロメンも突破可能",
      "1stムーナ・1stイオフィ・SP推しスキル・2ndイオフィにより、エール加速とアーカイブ回収が極めて優秀"
    ],
    "cautions": [
      "1stBuzzムーナはダウンすると自分のライフが-2されるため、落とされるタイミングの管理が重要",
      "IDENTIFY -AREA 15- は自分のステージ全員が #ID1期生 でないと使用できない",
      "2ndムーナや1stBuzzムーナの最大火力にはエール4枚以上が必要なため、序盤のBloom加速を最優先する"
    ],
    "gameplan": [
      "1ターン目：Debutムーナを中心にイオフィ1枚を添えてステージ6面を展開",
      "2ターン目：センターを1stBuzzムーナへBloomし、バックの1stムーナ＆1stイオフィでエール加速",
      "3ターン目：2ndムーナをコラボ展開。「星の運命」と「Tidal Eclipse」＋推しスキルで一気に削り切る",
      "4ターン目：ダウンしたエールを2ndイオフィ「AREA 15」で回収し、2体目の2ndムーナでフィニッシュ"
    ]
  },
  "cardSections": [
    {
      "id": "sec-moona",
      "title": "ムーナの性能",
      "description": "デッキの主軸となる推しホロメンおよび各ステージのムーナ・ホシノヴァの性能と役割です。",
      "cards": [
        {
          "cardId": "hBP06-006_0",
          "customImageUrl": "",
          "name": "ムーナ・ホシノヴァ",
          "category": "推しホロメン",
          "color": "青",
          "stat": "LIFE 5",
          "role": "特殊ダメ連動・エール加速",
          "abilities": [
            {
              "type": "推しスキル",
              "name": "満月の輝き（ホロパワー:1 / ターンに1回）",
              "text": "相手のホロメンに特殊ダメージを与えた時、相手のセンターホロメンとコラボホロメンに特殊ダメージ20ずつを与える。"
            },
            {
              "type": "SP推しスキル",
              "name": "双月の斉唱（ホロパワー:2 / ゲームに1回）",
              "text": "自分と相手のステージ上にエールが合計6枚以上あれば、エールデッキの中からエール1〜3枚を公開し、自分の #ID1期生 に割り振って送れる。"
            }
          ],
          "note": "爆発の魔法や2ndムーナの特殊ダメージから「満月の輝き」を連鎖させ、倍化コンボの起点を作ります。"
        },
        {
          "cardId": "hBP06-053_0",
          "customImageUrl": "",
          "name": "ムーナ・ホシノヴァ",
          "category": "2nd ホロメン",
          "color": "青",
          "stat": "HP 200",
          "role": "メインアタッカー・倍化フィニッシャー",
          "abilities": [
            {
              "type": "コラボエフェクト",
              "name": "星の運命",
              "text": "相手のセンターかコラボホロメンが既に受けているダメージと同じ数値の特殊ダメージを与える（実質ダメージ2倍）。"
            },
            {
              "type": "アーツ",
              "name": "Tidal Eclipse（90 / 特攻+50）",
              "text": "このホロメンにエールが4枚以上付いていれば、相手のセンターかコラボホロメンに追加で90点の特殊ダメージを与える。"
            }
          ],
          "note": "エール4枚条件を満たすと合計180点相当＋特殊ダメージ起点で推しスキルも誘発する超主力カード。"
        },
        {
          "cardId": "hBP06-052_0",
          "customImageUrl": "",
          "name": "ムーナ・ホシノヴァ Buzz",
          "category": "1st Buzz ホロメン",
          "color": "青",
          "stat": "HP 240",
          "role": "中盤のエース・ダメージ倍化",
          "abilities": [
            {
              "type": "ギフト",
              "name": "新月",
              "text": "このムーナが相手のホロメンにアーツダメージを与えた時、その相手が受けているダメージと同じ数値の特殊ダメージを与える（ダメージ倍化）。"
            },
            {
              "type": "アーツ",
              "name": "下弦の月（20+）",
              "text": "推しホロメンがムーナで、このホロメンにエールが4枚以上付いていれば、アーツ+60点（合計80点 → 新月で倍化）。"
            }
          ],
          "note": "※注意：このホロメンがダウンすると自分のライフが-2されるため、HP240を活かして的確に圧力をかけましょう。"
        },
        {
          "cardId": "hBP01-090_0",
          "customImageUrl": "",
          "name": "ムーナ・ホシノヴァ",
          "category": "1st ホロメン",
          "color": "青",
          "stat": "HP 110",
          "role": "序盤のエール加速エンジン",
          "abilities": [
            {
              "type": "ブルームエフェクト",
              "name": "ラピスラズリ",
              "text": "自分のエールデッキから緑か青のエール1枚を公開し、自分の好きなホロメンに送れる。"
            },
            {
              "type": "アーツ",
              "name": "楽しみにしてて!!（20）",
              "text": "1エールで動ける小回りの利くアーツ。"
            }
          ],
          "note": "バックに並べて一気にBloomすることで、2ターン目から4エール条件を軽々達成できます。"
        }
      ]
    },
    {
      "id": "sec-support",
      "title": "相方（イオフィ）＆主要サポート",
      "description": "エール供給・回収を担うイオフィと、デッキを円滑に回すイベントカードの解説です。",
      "cards": [
        {
          "cardId": "hBP01-054_0",
          "customImageUrl": "",
          "name": "アイラニ・イオフィフティーン",
          "category": "1st ホロメン",
          "color": "緑",
          "stat": "HP 120",
          "role": "ID専用エール加速",
          "abilities": [
            {
              "type": "ブルームエフェクト",
              "name": "絵の光が広がる",
              "text": "自分のエールデッキの上から1枚を、イオフィ以外の #ID を持つホロメンに送れる。"
            },
            {
              "type": "アーツ",
              "name": "楽しみにしてるよ！（30）",
              "text": "序盤の削りにも対応可能。"
            }
          ],
          "note": "センターのムーナへ無条件でエールデッキトップから加速できる重要パーツ。"
        },
        {
          "cardId": "hBP01-055_0",
          "customImageUrl": "",
          "name": "アイラニ・イオフィフティーン",
          "category": "2nd ホロメン",
          "color": "緑",
          "stat": "HP 180",
          "role": "後半エール回収＆サブアタッカー",
          "abilities": [
            {
              "type": "コラボエフェクト",
              "name": "AREA 15",
              "text": "自分のアーカイブのエール1枚ずつを、自分の #ID を持つホロメン1〜3人に送れる。"
            },
            {
              "type": "アーツ",
              "name": "リレーションスカイ（100+ / 特攻+50）",
              "text": "自分のステージにイオフィ以外の #ID を持つホロメンがいる時、アーツ+50（合計150点）。"
            }
          ],
          "note": "Buzzムーナや前衛がダウンした直後のエール立て直しに最適。自身も150打点でしっかり殴れます。"
        },
        {
          "cardId": "hBP06-095_0",
          "customImageUrl": "",
          "name": "IDENTIFY -AREA 15-",
          "category": "サポート・イベント（LIMITED）",
          "color": "サポート",
          "stat": "LIMITED",
          "role": "ID1期生サーチ＆フィニッシュ補助",
          "abilities": [
            {
              "type": "メイン効果",
              "name": "LIMITED: AREA 15",
              "text": "自分のステージ全員が #ID1期生 の時のみ使用可能。デッキから #ID1期生 のホロメン2枚を公開して手札に加える。"
            },
            {
              "type": "サブ能力",
              "name": "エールデッキ0枚時ボーナス",
              "text": "自分のエールデッキが0枚なら、このターン #ID1期生 が相手のセンターホロメンをダウンさせた時、追加で相手のライフ-1。"
            }
          ],
          "note": "序盤は安定サーチ、終盤はエールを掘り切った後の詰めカードとして腐りません。"
        },
        {
          "cardId": "hBP02-079_0",
          "customImageUrl": "",
          "name": "爆発の魔法",
          "category": "サポート・イベント",
          "color": "サポート",
          "stat": "#魔法",
          "role": "特殊ダメージ要員・推しスキル起動",
          "abilities": [
            {
              "type": "イベント効果",
              "name": "特殊ダメージ20点",
              "text": "相手のセンターかコラボホロメンに特殊ダメージ20を与える（ダウンしても相手のライフは減らない / #魔法 はターンに1回）。"
            }
          ],
          "note": "アーツ前に打つことで推しスキル「満月の輝き」を起動し、ダメージ倍化前の種ダメージを一気に稼げます。"
        }
      ]
    }
  ],
  "turns": [
    {
      "id": "turn-1",
      "label": "Turn 1",
      "title": "1ターン目：Debutフル展開（ステージ6面構築）",
      "summary": "推しホロメン以外にステージ上限の6人までDebutを並べ、次ターンの一斉Bloomとエール加速の準備を整えます。",
      "points": [
        "センターにDebutムーナ（HP90）、バックにDebutイオフィ（HP70）×1＋Debutムーナ×4を配置",
        "ステージ全員を #ID1期生 で統一しておくことで次ターン以降の「IDENTIFY -AREA 15-」の条件を満たす",
        "Debutムーナの「ムーン ムーン ムーナだよ！」でサイコロ偶数ならバックへ特殊ダメージ20も狙える"
      ],
      "counts": {
        "life": 5,
        "holopower": 0,
        "deck": 42,
        "yellDeck": 19,
        "archive": 0
      },
      "board": {
        "oshi": {
          "cardId": "hBP06-006_0",
          "name": "推し ムーナ",
          "yells": 0,
          "stack": 1,
          "rested": false,
          "note": "LIFE 5"
        },
        "center": {
          "cardId": "hBP01-088_0",
          "name": "Debut ムーナ",
          "yells": 1,
          "stack": 1,
          "rested": false,
          "note": "HP 90"
        },
        "collab": null,
        "archiveTop": null,
        "back": [
          {
            "cardId": "hBP01-052_0",
            "name": "Debut イオフィ",
            "yells": 0,
            "stack": 1,
            "rested": false,
            "note": "HP 70"
          },
          {
            "cardId": "hBP01-088_0",
            "name": "Debut ムーナ",
            "yells": 0,
            "stack": 1,
            "rested": false,
            "note": "HP 90"
          },
          {
            "cardId": "hBP01-088_0",
            "name": "Debut ムーナ",
            "yells": 0,
            "stack": 1,
            "rested": false,
            "note": "HP 90"
          },
          {
            "cardId": "hBP01-088_0",
            "name": "Debut ムーナ",
            "yells": 0,
            "stack": 1,
            "rested": false,
            "note": "HP 90"
          },
          {
            "cardId": "hBP01-088_0",
            "name": "Debut ムーナ",
            "yells": 0,
            "stack": 1,
            "rested": false,
            "note": "HP 90"
          }
        ]
      }
    },
    {
      "id": "turn-2",
      "label": "Turn 2",
      "title": "2ターン目：1st一斉Bloom＆高速エール加速",
      "summary": "センターを1stBuzzムーナへBloomし、バックの1stイオフィ・1stムーナ達のブルームエフェクトでエールを一気に集めます。",
      "points": [
        "センターを1stBuzzムーナ（HP240）へBloom。バックも1stイオフィ＋1stムーナ（ラピスラズリ）×4へBloom",
        "「絵の光が広がる」＋「ラピスラズリ」連打でセンターのBuzzムーナに素早く4エール以上を供給",
        "下弦の月（20+60=80点）＋ギフト「新月」の倍化で中盤から大ダメージを叩き込む"
      ],
      "counts": {
        "life": 5,
        "holopower": 1,
        "deck": 36,
        "yellDeck": 13,
        "archive": 1
      },
      "board": {
        "oshi": {
          "cardId": "hBP06-006_0",
          "name": "推し ムーナ",
          "yells": 0,
          "stack": 1,
          "rested": false,
          "note": "SP準備OK"
        },
        "center": {
          "cardId": "hBP06-052_0",
          "name": "1stBuzz ムーナ",
          "yells": 4,
          "stack": 2,
          "rested": false,
          "note": "HP 240 / 下弦の月+60"
        },
        "collab": null,
        "archiveTop": null,
        "back": [
          {
            "cardId": "hBP01-054_0",
            "name": "1st イオフィ",
            "yells": 0,
            "stack": 2,
            "rested": false,
            "note": "絵の光が広がる"
          },
          {
            "cardId": "hBP01-090_0",
            "name": "1st ムーナ",
            "yells": 1,
            "stack": 2,
            "rested": false,
            "note": "ラピスラズリ"
          },
          {
            "cardId": "hBP01-090_0",
            "name": "1st ムーナ",
            "yells": 1,
            "stack": 2,
            "rested": false,
            "note": "ラピスラズリ"
          },
          {
            "cardId": "hBP01-090_0",
            "name": "1st ムーナ",
            "yells": 0,
            "stack": 2,
            "rested": false,
            "note": "ラピスラズリ"
          },
          {
            "cardId": "hBP01-090_0",
            "name": "1st ムーナ",
            "yells": 0,
            "stack": 2,
            "rested": false,
            "note": "ラピスラズリ"
          }
        ]
      }
    },
    {
      "id": "turn-3",
      "label": "Turn 3",
      "title": "3ターン目：2ndムーナ着地＆ダメージ倍化フルコンボ",
      "summary": "2ndムーナをコラボへ出し「星の運命」＋「Tidal Eclipse」、さらにセンター1stBuzzムーナの「新月」で相手盤面を制圧します。",
      "points": [
        "バックから2ndムーナをコラボへ出し、既にダメージが乗っている相手へ「星の運命」で倍化追撃",
        "「爆発の魔法」→推しスキル「満月の輝き」→「星の運命」→「Tidal Eclipse」の順で特殊ダメージを連鎖",
        "バックにも2ndイオフィと2体目の2ndムーナを育成しておき、次ターンの切り返しを盤石にする"
      ],
      "counts": {
        "life": 4,
        "holopower": 2,
        "deck": 30,
        "yellDeck": 9,
        "archive": 3
      },
      "board": {
        "oshi": {
          "cardId": "hBP06-006_0",
          "name": "推し ムーナ",
          "yells": 0,
          "stack": 1,
          "rested": false,
          "note": "満月の輝き発動"
        },
        "center": {
          "cardId": "hBP06-052_0",
          "name": "1stBuzz ムーナ",
          "yells": 4,
          "stack": 2,
          "rested": false,
          "note": "新月で倍化"
        },
        "collab": {
          "cardId": "hBP06-053_0",
          "name": "2nd ムーナ",
          "yells": 4,
          "stack": 3,
          "rested": false,
          "note": "星の運命 / Tidal Eclipse"
        },
        "archiveTop": null,
        "back": [
          {
            "cardId": "hBP01-055_0",
            "name": "2nd イオフィ",
            "yells": 1,
            "stack": 3,
            "rested": false,
            "note": "次ターンコラボ要員"
          },
          null,
          {
            "cardId": "hBP06-053_0",
            "name": "2nd ムーナ",
            "yells": 2,
            "stack": 3,
            "rested": false,
            "note": "後続アタッカー"
          },
          {
            "cardId": "hBP01-090_0",
            "name": "1st ムーナ",
            "yells": 0,
            "stack": 2,
            "rested": false,
            "note": "HP 110"
          },
          {
            "cardId": "hBP01-090_0",
            "name": "1st ムーナ",
            "yells": 0,
            "stack": 2,
            "rested": false,
            "note": "HP 110"
          }
        ]
      }
    },
    {
      "id": "turn-4",
      "label": "Turn 4",
      "title": "4ターン目：2ndイオフィ回収＆2ndムーナ連打でフィニッシュ",
      "summary": "センターの1stBuzzムーナがダウンした後も、2ndイオフィの「AREA 15」でアーカイブのエールを即回収して攻め続けます。",
      "points": [
        "1stBuzzムーナがアーカイブへ送られたら（ライフ-2注意）、後続の2ndムーナをセンターへ前進",
        "前ターンコラボした2ndムーナはバックでお休み。代わりに2ndイオフィをコラボして「AREA 15」を発動！",
        "アーカイブに落ちた大量のエールをセンター2ndムーナ＆コラボ2ndイオフィへ即座に再配分してフィニッシュ"
      ],
      "counts": {
        "life": 2,
        "holopower": 2,
        "deck": 25,
        "yellDeck": 5,
        "archive": 8
      },
      "board": {
        "oshi": {
          "cardId": "hBP06-006_0",
          "name": "推し ムーナ",
          "yells": 0,
          "stack": 1,
          "rested": false,
          "note": "フィニッシュ補助"
        },
        "center": {
          "cardId": "hBP06-053_0",
          "name": "2nd ムーナ",
          "yells": 4,
          "stack": 3,
          "rested": false,
          "note": "Tidal Eclipse 準備完了"
        },
        "collab": {
          "cardId": "hBP01-055_0",
          "name": "2nd イオフィ",
          "yells": 3,
          "stack": 3,
          "rested": false,
          "note": "AREA 15 でエール回収"
        },
        "archiveTop": {
          "cardId": "hBP06-052_0",
          "name": "1stBuzz ムーナ",
          "yells": 0,
          "stack": 2,
          "rested": false,
          "note": "ダウン時ライフ-2"
        },
        "back": [
          null,
          {
            "cardId": "hBP06-053_0",
            "name": "2nd ムーナ",
            "yells": 2,
            "stack": 3,
            "rested": true,
            "note": "お休み中"
          },
          null,
          {
            "cardId": "hBP01-090_0",
            "name": "1st ムーナ",
            "yells": 0,
            "stack": 2,
            "rested": false,
            "note": "HP 110"
          },
          {
            "cardId": "hBP01-090_0",
            "name": "1st ムーナ",
            "yells": 0,
            "stack": 2,
            "rested": false,
            "note": "HP 110"
          }
        ]
      }
    }
  ],
  "deckList": {
    "oshiCardNumber": "hBP06-006_0",
    "mainDeck": [
      {
        "cardId": "hBP01-088_0",
        "name": "Debut ムーナ・ホシノヴァ",
        "count": 8,
        "group": "ホロメン"
      },
      {
        "cardId": "hBP01-090_0",
        "name": "1st ムーナ・ホシノヴァ（ラピスラズリ）",
        "count": 4,
        "group": "ホロメン"
      },
      {
        "cardId": "hBP06-052_0",
        "name": "1stBuzz ムーナ・ホシノヴァ",
        "count": 4,
        "group": "ホロメン"
      },
      {
        "cardId": "hBP06-053_0",
        "name": "2nd ムーナ・ホシノヴァ（Tidal Eclipse）",
        "count": 4,
        "group": "ホロメン"
      },
      {
        "cardId": "hBP01-052_0",
        "name": "Debut アイラニ・イオフィフティーン",
        "count": 4,
        "group": "ホロメン"
      },
      {
        "cardId": "hBP01-054_0",
        "name": "1st アイラニ・イオフィフティーン",
        "count": 4,
        "group": "ホロメン"
      },
      {
        "cardId": "hBP01-055_0",
        "name": "2nd アイラニ・イオフィフティーン",
        "count": 3,
        "group": "ホロメン"
      },
      {
        "cardId": "hBP06-095_0",
        "name": "IDENTIFY -AREA 15-",
        "count": 4,
        "group": "サポート"
      },
      {
        "cardId": "hBP02-079_0",
        "name": "爆発の魔法",
        "count": 3,
        "group": "サポート"
      }
    ],
    "yellDeck": [
      {
        "cardId": "hY04-003_0",
        "name": "青エール",
        "count": 14
      },
      {
        "cardId": "hY02-001_0",
        "name": "緑エール",
        "count": 6
      }
    ],
    "note": "※サンプル枚数です。右上の「デッキJSON読込」から手元のデッキJSON（oshiCardNumber / mainDeckCardNumbers / yellDeckCardNumbers形式）をそのまま反映できます。"
  }
},
  blank: {
  "version": "1.0",
  "meta": {
    "title": "〇〇デッキ 解説資料（テンプレート）",
    "subtitle": "ここにデッキのコンセプトや特徴を1行で入力します",
    "author": "作成者名",
    "updatedAt": "2026-12-02",
    "themeColor": "purple",
    "oshiCardId": "",
    "tags": [
      "#JP",
      "デッキタイプ",
      "キーカード"
    ],
    "overview": "このデッキの基本戦略・勝ち筋・構築の軸をここに記載してください。上部の「編集モード」からすべてのテキスト・カード画像・盤面配置を自由に書き換えられます。",
    "strengths": [
      "強み1：序盤の安定感やエール加速性能など",
      "強み2：フィニッシュ火力や2面取り性能など"
    ],
    "cautions": [
      "注意点1：弱点・ケアすべき対面やプレイングの注意点",
      "注意点2：リソース管理で気をつけるポイント"
    ],
    "gameplan": [
      "1ターン目：初動の理想展開",
      "2ターン目：1st Bloomと中盤の盤面形成",
      "3ターン目以降：2nd着地とフィニッシュプラン"
    ]
  },
  "cardSections": [
    {
      "id": "sec-main",
      "title": "メインホロメンの性能",
      "description": "推しホロメンや主力ホロメンの役割を解説します。",
      "cards": [
        {
          "cardId": "",
          "customImageUrl": "",
          "name": "推しホロメン名",
          "category": "推しホロメン",
          "color": "青",
          "stat": "LIFE 5",
          "role": "デッキの核",
          "abilities": [
            {
              "type": "推しスキル",
              "name": "スキル名",
              "text": "スキルの効果や使いどころを記入します。"
            },
            {
              "type": "SP推しスキル",
              "name": "SPスキル名",
              "text": "ゲーム中1回の強力な効果と発動タイミングを記入します。"
            }
          ],
          "note": "採用理由やワンポイント解説を記入します。"
        },
        {
          "cardId": "",
          "customImageUrl": "",
          "name": "主力2ndホロメン名",
          "category": "2nd ホロメン",
          "color": "青",
          "stat": "HP 200",
          "role": "メインアタッカー",
          "abilities": [
            {
              "type": "ブルームエフェクト",
              "name": "エフェクト名",
              "text": "効果内容を入力します。"
            },
            {
              "type": "アーツ",
              "name": "アーツ名（120）",
              "text": "打点や追加効果を記入します。"
            }
          ],
          "note": "このカードを活かすコンボや必要エール数をメモします。"
        }
      ]
    },
    {
      "id": "sec-sub",
      "title": "サポート・相方カード",
      "description": "ドロソ・サーチ・コンボパーツなどの解説枠です。",
      "cards": [
        {
          "cardId": "",
          "customImageUrl": "",
          "name": "サポートカード名",
          "category": "サポート・イベント",
          "color": "サポート",
          "stat": "LIMITED",
          "role": "展開補助",
          "abilities": [
            {
              "type": "効果",
              "name": "メイン効果",
              "text": "カードの効果と採用枚数の目安を記入します。"
            }
          ],
          "note": ""
        }
      ]
    }
  ],
  "turns": [
    {
      "id": "turn-1",
      "label": "Turn 1",
      "title": "1ターン目：理想の初動盤面",
      "summary": "1ターン目に目指す配置と優先順位を記入します。",
      "points": [
        "センターとバックの優先配置を記入",
        "マリガン基準やサポートの使い方を記入"
      ],
      "counts": {
        "life": 5,
        "holopower": 0,
        "deck": 42,
        "yellDeck": 19,
        "archive": 0
      },
      "board": {
        "oshi": {
          "cardId": "",
          "name": "推しホロメン",
          "yells": 0,
          "stack": 1,
          "rested": false,
          "note": ""
        },
        "center": {
          "cardId": "",
          "name": "Debut センター",
          "yells": 1,
          "stack": 1,
          "rested": false,
          "note": ""
        },
        "collab": null,
        "archiveTop": null,
        "back": [
          {
            "cardId": "",
            "name": "バック1",
            "yells": 0,
            "stack": 1,
            "rested": false,
            "note": ""
          },
          {
            "cardId": "",
            "name": "バック2",
            "yells": 0,
            "stack": 1,
            "rested": false,
            "note": ""
          },
          null,
          null,
          null
        ]
      }
    }
  ],
  "deckList": {
    "oshiCardNumber": "",
    "mainDeck": [],
    "yellDeck": [],
    "note": "「デッキJSON読込」または編集モードからカードを追加してください。"
  }
}
};
