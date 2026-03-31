# Homepage Project Structure

## 概要
`ears2023.org`（一般財団法人教育研究支援機構）のコンテンツを `kyoikushinko-zaidan.jp` のデザインスタイルで再構築したもの。
Ver2で「問いと対話を育てる教育・研究の財団法人」へコンセプト転換。

## 出力先
`C:\Users\dabi\claude-code\homepage`

## ファイル構成
```
homepage/
├── index.html          ← トップページ（ver2: 理念・導線・広報誌中心）
├── whitepaper.html     ← 白皮書ページ
├── research.html       ← 研究・対話テーマページ（7つの問い）
├── scholarship.html    ← 奨学金ページ（4区分）
├── services.html       ← 事業内容＋プログラム一覧
├── dx-program.html     ← DX推進リーダー育成プログラム詳細（6コース）
├── ai-dx-academy.html  ← AI-DX Academy詳細（3コース）
├── style.css           ← 全ページ共通スタイル
├── script.js           ← 全ページ共通スクリプト（ハンバーガー/スムーススクロール/フェードイン/ヘッダー変化）
└── promt.txt           ← （元からあったファイル）
```

## ナビゲーション構成（全ページ共通）
**ヘッダー**: 理念 / 白皮書 / 研究・対話 / 奨学金 / 法人概要
**フッター**: 理念 / 白皮書 / 研究・対話 / 奨学金 / 法人概要 / 事業・プログラム

## index.html セクション構成
1. ヘッダー（ロゴ＋ナビ＋ハンバーガー）
2. ヒーロー「社会が次に必要とする価値を、教育という形で先に形にする。」
3. 理念 `#philosophy`（理念文＋理事長メッセージ）
4. 主要導線 `#explore`（白皮書/研究・対話/奨学金 3カードリンク）
5. 広報誌 `#kaya`（『萱（かや）』Vol.1紹介）
6. 法人概要 `#about`（テーブル形式 + services.htmlへのリンク）
7. お問い合わせ `#contact`
8. フッター（ダーク背景）

## サブページ共通構成
- 共通ヘッダー（ロゴ＋ナビ＋ハンバーガー）
- ページヒーロー（パンくずリスト付き）
- コンテンツセクション
- 共通フッター

## プログラム追加手順
1. `dx-program.html` をテンプレートにして新しいHTMLファイルを作成
2. `services.html` の `.programs-grid` 内にカード（`<a class="program-card">...</a>`）を追加

## デザイン仕様
- カラー: メイン `#00509e`, フッター `#1a1a2e`, 背景白, アクセント `#e8f0fe`
- フォント: `"Noto Sans JP", "Helvetica Neue", sans-serif`（Google Fonts）
- レスポンシブ: モバイル(~768px), タブレット(~1024px), デスクトップ
- サブページのナビリンクは `index.html#セクション名` 形式

## コンテンツ元
- サイト: ears2023.org
- 連絡先: info@ears2023.org
- 住所: 〒104-0061 東京都中央区銀座１丁目１２番４号 N&E BLD.6F
- 代表理事: 結城 安世
- 成立日: 令和5年1月13日
