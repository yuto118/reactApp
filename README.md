# Skill Orchestrator Dashboard

司令塔UI - 適切なスキルを自動選定するダッシュボード

## 概要

このダッシュボードは、ユーザーからの依頼・問い合わせ・ログ・要件などを受け取り、利用可能な Agent Skills の中から最適なスキルを自動的に選定し、実行計画を提示します。

## 機能

- **3カラムUI**: 入力 / サマリ / 詳細の見やすいレイアウト
- **厳密な型定義**: TypeScript strict モードで skill-selector の JSON 型を完全定義
- **モック判定エンジン**: incident / code_review / requirements などを簡易判定
- **JSON Viewer**: 折りたたみ可能で、コピー機能付き
- **プリセットシナリオ**: 8つのサンプルシナリオで即座に動作確認可能

## 技術スタック

- **React 18** - UI フレームワーク
- **TypeScript 5.7** - 型安全性（strict モード）
- **Vite 6** - 高速ビルドツール
- **Tailwind CSS 3** - ユーティリティファースト CSS
- **lucide-react** - アイコンライブラリ

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで http://localhost:5173 が自動的に開きます。

### 3. ビルド

```bash
npm run build
```

ビルド成果物は `dist/` ディレクトリに生成されます。

### 4. プレビュー

```bash
npm run preview
```

## 使い方

1. **入力パネル**（左カラム）:
   - テキストエリアに依頼内容を入力
   - または「プリセットを選択」から既存のシナリオを読み込み
   - 「分析」ボタンをクリック（または Ctrl+Enter）

2. **サマリパネル**（中央カラム）:
   - 検出された意図（incident, code_review など）
   - 信頼度メーター
   - 推奨スキルの簡潔なリスト
   - 確認事項の表示

3. **詳細パネル**（右カラム）:
   - **スキル詳細**タブ: 各スキルの詳細情報
   - **質問**タブ: ユーザーへの確認質問
   - **引き渡し**タブ: 次工程への情報
   - **JSON**タブ: 生JSONデータの表示とコピー

## プリセットシナリオ

1. **障害対応**: 本番環境での500エラー
2. **コードレビュー**: Pull Request の認証処理追加
3. **要件相談**: 請求書処理の自動化
4. **セキュリティ監査**: GDPR対応の確認
5. **API設計**: ユーザー管理API の設計
6. **DB設計**: ECサイトのデータベース設計
7. **デプロイ戦略**: CI/CDパイプラインの構築
8. **技術選定**: React vs Vue.js の比較

## プロジェクト構成

```
c:\Users\yuto1\reactApp\
├── src/
│   ├── types/
│   │   └── skill-selector.ts      # 型定義
│   ├── components/
│   │   ├── InputPanel.tsx         # 入力パネル
│   │   ├── PlanSummary.tsx        # サマリパネル
│   │   ├── DetailsPanel.tsx       # 詳細パネル
│   │   └── JsonViewer.tsx         # JSONビューワー
│   ├── lib/
│   │   ├── orchestrator.ts        # モック判定ロジック
│   │   └── mock-data.ts           # サンプルデータ
│   ├── utils/
│   │   └── clipboard.ts           # クリップボード操作
│   ├── App.tsx                    # メインアプリ
│   ├── main.tsx                   # エントリーポイント
│   └── index.css                  # グローバルスタイル
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 今後の拡張予定

- バックエンド API 連携（orchestrator.ts を実装に置き換え）
- 履歴機能（LocalStorage）
- エクスポート機能（JSON/Markdown）
- カスタムスキル追加UI
- ダークモード対応

## ライセンス

MIT
