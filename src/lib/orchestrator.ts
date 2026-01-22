/**
 * Skill Orchestrator - モック判定エンジン
 * ユーザー入力から適切なスキルを選定する簡易実装
 */

import type { DetectedIntent, SkillSelectorOutput, SkillName } from '@/types/skill-selector';

/**
 * キーワードベースの意図判定パターン
 */
const INTENT_PATTERNS: Record<DetectedIntent, string[]> = {
  incident: [
    'エラー', 'error', '障害', '500', '503', 'スタックトレース', 'stack trace',
    'バグ', 'bug', '落ちる', 'クラッシュ', 'crash', '動かない', '本番',
    'exception', '例外', 'undefined', 'null reference'
  ],
  code_review: [
    'レビュー', 'review', 'PR', 'プルリク', 'pull request', 'diff',
    'コード', 'code', 'チェック', '品質', '見て', 'マージ', 'merge'
  ],
  requirements: [
    'したい', 'たい', '要望', '顧客', 'ユーザー', '機能', '実現',
    '相談', '議事録', 'ミーティング', '会議', '提案', '改善'
  ],
  security: [
    'セキュリティ', 'security', '脆弱性', '監査', 'audit', 'GDPR',
    'コンプライアンス', '個人情報', '認証', '認可', '暗号化'
  ],
  api_design: [
    'API', 'エンドポイント', 'endpoint', 'REST', 'GraphQL',
    'リクエスト', 'レスポンス', 'OpenAPI', 'Swagger'
  ],
  db_design: [
    'データベース', 'database', 'DB', 'テーブル', 'スキーマ',
    'マイグレーション', 'ER図', '正規化', 'インデックス', 'SQL'
  ],
  deploy: [
    'デプロイ', 'deploy', 'リリース', 'release', 'CI/CD', 'パイプライン',
    '本番環境', 'ステージング', '環境', 'ロールバック'
  ],
  tech_stack: [
    '技術選定', '比較', 'vs', 'どっち', '選ぶ', 'フレームワーク',
    'ライブラリ', 'アーキテクチャ', '構成', 'スタック'
  ],
  deliverable: [
    '提案書', '仕様書', 'スライド', 'ドキュメント', '資料',
    'Excel', 'Word', 'PowerPoint', 'PDF'
  ],
  unknown: []
};

/**
 * セキュリティ関連のキーワード（追加判定用）
 */
const SECURITY_KEYWORDS = [
  '認証', '認可', 'auth', 'authorization', 'authentication',
  'jwt', 'token', 'パスワード', 'password', 'セキュリティ'
];

/**
 * 意図を検出
 */
function detectIntent(input: string): { intent: DetectedIntent; confidence: number } {
  const normalizedInput = input.toLowerCase();
  
  // 各意図のマッチ数をカウント
  const scores: Record<DetectedIntent, number> = {
    incident: 0,
    code_review: 0,
    requirements: 0,
    security: 0,
    api_design: 0,
    db_design: 0,
    deploy: 0,
    tech_stack: 0,
    deliverable: 0,
    unknown: 0
  };
  
  for (const [intent, keywords] of Object.entries(INTENT_PATTERNS)) {
    for (const keyword of keywords) {
      if (normalizedInput.includes(keyword.toLowerCase())) {
        scores[intent as DetectedIntent]++;
      }
    }
  }
  
  // 最高スコアの意図を取得
  let maxScore = 0;
  let detectedIntent: DetectedIntent = 'unknown';
  
  for (const [intent, score] of Object.entries(scores)) {
    if (score > maxScore) {
      maxScore = score;
      detectedIntent = intent as DetectedIntent;
    }
  }
  
  // 信頼度を計算 (キーワード数に基づく)
  let confidence = 0.5;
  if (maxScore >= 3) confidence = 0.95;
  else if (maxScore === 2) confidence = 0.85;
  else if (maxScore === 1) confidence = 0.7;
  else confidence = 0.5;
  
  return { intent: detectedIntent, confidence };
}

/**
 * セキュリティスキルが必要かチェック
 */
function needsSecurityAudit(input: string): boolean {
  const normalizedInput = input.toLowerCase();
  return SECURITY_KEYWORDS.some(keyword => 
    normalizedInput.includes(keyword.toLowerCase())
  );
}

/**
 * 推奨スキルシーケンスを生成
 */
function generateRecommendedSequence(
  intent: DetectedIntent,
  input: string
): SkillSelectorOutput['recommended_sequence'] {
  const needsSecurity = needsSecurityAudit(input);
  
  switch (intent) {
    case 'incident':
      return [
        {
          skill: 'error-diagnostician',
          why: '本番障害のため、緊急で根本原因を特定し、暫定回避策と恒久対策を整理する必要がある',
          confirm_before_run: [
            '影響範囲（全ユーザー or 特定条件）は把握済みか',
            'いつから発生しているか（デプロイ直後 or 突然）'
          ],
          expected_output: '根本原因分析、影響範囲評価、暫定回避策、恒久対策、再発防止策'
        },
        {
          skill: 'code-reviewer',
          why: '原因特定後、該当コードの品質レビューで類似問題を洗い出す',
          confirm_before_run: [],
          expected_output: '問題箇所および関連コードのレビュー結果'
        }
      ];
      
    case 'code_review':
      const codeReviewSequence: SkillSelectorOutput['recommended_sequence'] = [
        {
          skill: 'code-reviewer',
          why: 'コード変更のレビュー依頼のため、品質・設計・保守性の観点でレビューを実施',
          confirm_before_run: [
            'プロジェクトのコーディング規約は .cursor/rules/ にあるか'
          ],
          expected_output: '指摘事項（重要度付き）、修正提案、良い点、総合判定'
        }
      ];
      
      if (needsSecurity) {
        codeReviewSequence.push({
          skill: 'security-auditor',
          why: '認証処理の変更のため、セキュリティ観点での監査が必須',
          confirm_before_run: [],
          expected_output: 'セキュリティリスク評価、脆弱性チェック、修正推奨事項'
        });
      }
      
      return codeReviewSequence;
      
    case 'requirements':
      return [
        {
          skill: 'requirement-analyzer',
          why: '顧客要望が抽象的なため、まず要件を構造化する必要がある',
          confirm_before_run: [
            '現在の業務フローは把握済みか',
            '自動化の範囲（入力〜出力）は確認済みか'
          ],
          expected_output: '構造化された要件定義書（機能要件、非機能要件、制約条件、受入基準）'
        },
        {
          skill: 'tech-stack-advisor',
          why: '要件確定後、適切な技術選定が必要',
          confirm_before_run: [],
          expected_output: '要件に適した技術スタックの推奨案'
        }
      ];
      
    case 'security':
      return [
        {
          skill: 'security-auditor',
          why: 'セキュリティ・コンプライアンスの確認が必要',
          confirm_before_run: [
            '対象システムの構成図は用意されているか',
            '準拠すべき規格（GDPR、SOC2等）は確認済みか'
          ],
          expected_output: 'セキュリティリスク評価、脆弱性一覧、修正優先順位、対策案'
        }
      ];
      
    case 'api_design':
      return [
        {
          skill: 'api-designer',
          why: 'API仕様の設計・レビューが必要',
          confirm_before_run: [
            'API のバージョニング戦略は決まっているか',
            '認証方式は確定しているか'
          ],
          expected_output: 'エンドポイント設計、リクエスト/レスポンス仕様、エラーハンドリング'
        }
      ];
      
    case 'db_design':
      return [
        {
          skill: 'database-architect',
          why: 'データベース設計・最適化が必要',
          confirm_before_run: [
            'データ量の見積もりはあるか',
            '既存DBからの移行が必要か'
          ],
          expected_output: 'テーブル設計、ER図、インデックス戦略、マイグレーション計画'
        }
      ];
      
    case 'deploy':
      return [
        {
          skill: 'deployment-orchestrator',
          why: 'デプロイ戦略・CI/CD パイプラインの整備が必要',
          confirm_before_run: [
            'デプロイ先の環境構成は確認済みか',
            'ロールバック手順は整備されているか'
          ],
          expected_output: 'デプロイ手順、環境差分管理、ロールバック戦略、監視設定'
        }
      ];
      
    case 'tech_stack':
      return [
        {
          skill: 'tech-stack-advisor',
          why: '技術選定・比較検討が必要',
          confirm_before_run: [
            'プロジェクトの制約条件（予算、期間、チームスキル）は明確か',
            '非機能要件（パフォーマンス、スケーラビリティ）は確認済みか'
          ],
          expected_output: '技術選定案、比較表、推奨理由、リスク評価'
        }
      ];
      
    case 'deliverable':
    case 'unknown':
    default:
      return [
        {
          skill: 'requirement-analyzer',
          why: '依頼内容を明確化し、適切なスキルを選定するため',
          confirm_before_run: [
            '最終的な成果物のイメージはあるか',
            '期限や制約条件はあるか'
          ],
          expected_output: '明確化された要件と次のアクションプラン'
        }
      ];
  }
}

/**
 * ユーザーへの質問を生成
 */
function generateQuestions(intent: DetectedIntent, confidence: number): string[] {
  if (confidence >= 0.9) {
    return []; // 高信頼度の場合は質問不要
  }
  
  if (intent === 'unknown' || confidence < 0.7) {
    return [
      '具体的に何を実現したいですか？',
      '現在どのような課題や問題がありますか？',
      '期待する成果物はどのようなものですか？'
    ];
  }
  
  // 中信頼度の場合、意図に応じた確認質問
  const questionMap: Partial<Record<DetectedIntent, string[]>> = {
    incident: [
      'このエラーはいつから発生していますか？（デプロイ直後 / 突然発生）',
      '影響を受けているユーザーの範囲は？（全体 / 特定条件）'
    ],
    code_review: [
      'この変更は新機能追加ですか、それともバグ修正ですか？',
      'レビューで特に注目してほしい点はありますか？'
    ],
    requirements: [
      '現在の業務フローは手作業ですか、それとも既存システムがありますか？',
      '想定されるユーザー数や利用頻度はどのくらいですか？'
    ]
  };
  
  return questionMap[intent] ?? [];
}

/**
 * 引き渡しノートを生成
 */
function generateHandoffNotes(intent: DetectedIntent): string[] {
  const notesMap: Record<DetectedIntent, string[]> = {
    incident: [
      '対応完了後、インシデントレポート作成が必要な場合は internal-comms または docx スキルへ引き渡し'
    ],
    code_review: [
      'レビュー完了後、指摘事項が多い場合は内部向けレビューレポートを internal-comms で作成することを推奨'
    ],
    requirements: [
      '要件定義完了後、提案書作成が必要な場合は doc-coauthoring または docx スキルへ引き渡し'
    ],
    security: [
      '監査完了後、監査レポートを docx または pptx で作成することを推奨'
    ],
    api_design: [
      'API設計完了後、OpenAPI仕様書の作成や開発者向けドキュメントを doc-coauthoring で作成'
    ],
    db_design: [
      'DB設計完了後、設計書やマイグレーション手順書を docx で作成'
    ],
    deploy: [
      'デプロイ戦略確定後、手順書やランブックを docx で作成'
    ],
    tech_stack: [
      '技術選定完了後、技術選定書や提案資料を pptx または docx で作成'
    ],
    deliverable: [
      '成果物の種類に応じて、doc-coauthoring, docx, pptx, xlsx のいずれかを使用'
    ],
    unknown: [
      '要件明確化後、適切な成果物作成スキルへ引き渡し'
    ]
  };
  
  return notesMap[intent] ?? [];
}

/**
 * ユーザー入力を分析し、推奨スキルシーケンスを返す
 */
export function analyzeInput(input: string): SkillSelectorOutput {
  // 空入力チェック
  if (!input.trim()) {
    return {
      detected_intent: 'unknown',
      confidence: 0.0,
      recommended_sequence: [],
      questions_to_user: [
        '何についてお手伝いしましょうか？',
        '具体的な依頼内容を教えてください。'
      ],
      handoff_notes: []
    };
  }
  
  // 意図を検出
  const { intent, confidence } = detectIntent(input);
  
  // 推奨スキルシーケンスを生成
  const recommended_sequence = generateRecommendedSequence(intent, input);
  
  // 質問を生成
  const questions_to_user = generateQuestions(intent, confidence);
  
  // 引き渡しノートを生成
  const handoff_notes = generateHandoffNotes(intent);
  
  return {
    detected_intent: intent,
    confidence,
    recommended_sequence,
    questions_to_user,
    handoff_notes
  };
}
