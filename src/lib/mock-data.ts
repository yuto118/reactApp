/**
 * モックデータ - サンプルシナリオ
 */

/**
 * プリセットシナリオ
 */
export interface PresetScenario {
  id: string;
  name: string;
  description: string;
  input: string;
}

/**
 * 3つのサンプルシナリオ
 */
export const PRESET_SCENARIOS: PresetScenario[] = [
  {
    id: 'incident',
    name: '障害対応',
    description: '本番環境でのエラー発生',
    input: `本番で500エラーが発生しています。スタックトレースはこれです：

Error: Cannot read property 'id' of undefined
  at getUserData (user.service.js:45)
  at processRequest (api.controller.js:120)

全ユーザーに影響が出ている可能性があります。緊急対応をお願いします。`
  },
  {
    id: 'code_review',
    name: 'コードレビュー',
    description: 'Pull Requestのレビュー依頼',
    input: `このPR diffをレビューしてください。

diff --git a/src/auth.js b/src/auth.js
+ const token = req.headers.authorization;
+ const user = jwt.verify(token, SECRET_KEY);
+ req.user = user;

認証処理を追加しました。セキュリティ面で問題がないか確認してください。`
  },
  {
    id: 'requirements',
    name: '要件相談',
    description: '顧客からの要望',
    input: `顧客から「請求書処理を自動化したい」と言われました。

現在は毎月100件程度の請求書を手作業でExcelに入力しています。
PDFで受け取った請求書をスキャンして、自動的にシステムに取り込みたいとのことです。

どのように進めればよいでしょうか？`
  },
  {
    id: 'security',
    name: 'セキュリティ監査',
    description: 'GDPR対応の確認',
    input: `ユーザー情報を扱うシステムのセキュリティ監査をお願いします。

個人情報（氏名、メールアドレス、住所）を保存しており、GDPR対応が必要です。
現在の実装で問題がないか、チェックしてください。`
  },
  {
    id: 'api_design',
    name: 'API設計',
    description: '新規APIエンドポイントの設計',
    input: `ユーザー管理APIを新規作成したいです。

以下のエンドポイントが必要です：
- ユーザー一覧取得
- ユーザー詳細取得
- ユーザー作成
- ユーザー更新
- ユーザー削除

RESTful な設計でお願いします。`
  },
  {
    id: 'db_design',
    name: 'DB設計',
    description: 'データベーススキーマの設計',
    input: `ECサイトのデータベース設計をしたいです。

必要なテーブル：
- ユーザー
- 商品
- 注文
- 注文明細

リレーションとインデックスも含めて設計してください。`
  },
  {
    id: 'deploy',
    name: 'デプロイ戦略',
    description: 'CI/CDパイプラインの構築',
    input: `新規プロジェクトのデプロイ戦略を検討したいです。

環境：
- 開発環境
- ステージング環境
- 本番環境

GitHub Actionsを使ってCI/CDを構築したいです。`
  },
  {
    id: 'tech_stack',
    name: '技術選定',
    description: 'フロントエンドフレームワークの選定',
    input: `新規Webアプリケーションの開発で、ReactとVue.jsのどちらを使うか迷っています。

要件：
- チームは5人（React経験者2人、Vue経験者1人）
- 開発期間は3ヶ月
- 管理画面とユーザー向け画面の両方が必要

どちらを選ぶべきでしょうか？`
  }
];

/**
 * プリセットシナリオをIDで取得
 */
export function getPresetScenario(id: string): PresetScenario | undefined {
  return PRESET_SCENARIOS.find(scenario => scenario.id === id);
}

/**
 * すべてのプリセットシナリオを取得
 */
export function getAllPresetScenarios(): PresetScenario[] {
  return PRESET_SCENARIOS;
}
