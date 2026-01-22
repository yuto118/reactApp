/**
 * skill-selector の JSON 出力型定義
 * SKILL.md の仕様に基づく厳密な型定義
 */

/**
 * 検出された意図のカテゴリ
 */
export type DetectedIntent = 
  | 'requirements'      // 要件定義・相談
  | 'code_review'       // コードレビュー
  | 'incident'          // 障害・エラー対応
  | 'security'          // セキュリティ・監査
  | 'api_design'        // API設計
  | 'db_design'         // データベース設計
  | 'deploy'            // デプロイ・CI/CD
  | 'tech_stack'        // 技術選定
  | 'deliverable'       // 成果物作成
  | 'unknown';          // 不明（要確認）

/**
 * 利用可能なスキル名
 */
export type SkillName = 
  | 'requirement-analyzer'
  | 'code-reviewer'
  | 'error-diagnostician'
  | 'security-auditor'
  | 'api-designer'
  | 'database-architect'
  | 'deployment-orchestrator'
  | 'tech-stack-advisor';

/**
 * 推奨スキルの詳細情報
 */
export interface RecommendedSkill {
  /** スキル名 */
  skill: SkillName;
  
  /** このスキルを選ぶ理由 */
  why: string;
  
  /** 実行前に確認すべき情報のリスト */
  confirm_before_run: string[];
  
  /** そのスキルから得たい成果物の要約 */
  expected_output: string;
}

/**
 * skill-selector の出力形式
 */
export interface SkillSelectorOutput {
  /** 検出された主な意図カテゴリ */
  detected_intent: DetectedIntent;
  
  /** 意図分類の信頼度 (0.0 〜 1.0) */
  confidence: number;
  
  /** 推奨するスキルの実行順序 (最大3つ) */
  recommended_sequence: RecommendedSkill[];
  
  /** 情報不足を埋めるための質問リスト */
  questions_to_user: string[];
  
  /** 次工程への引き渡し情報 */
  handoff_notes: string[];
}

/**
 * 信頼度レベルの判定
 */
export type ConfidenceLevel = 'high' | 'medium' | 'low';

/**
 * 信頼度から信頼度レベルを取得
 */
export function getConfidenceLevel(confidence: number): ConfidenceLevel {
  if (confidence >= 0.9) return 'high';
  if (confidence >= 0.7) return 'medium';
  return 'low';
}

/**
 * 意図カテゴリの表示名を取得
 */
export function getIntentDisplayName(intent: DetectedIntent): string {
  const displayNames: Record<DetectedIntent, string> = {
    requirements: '要件定義',
    code_review: 'コードレビュー',
    incident: '障害対応',
    security: 'セキュリティ監査',
    api_design: 'API設計',
    db_design: 'DB設計',
    deploy: 'デプロイ',
    tech_stack: '技術選定',
    deliverable: '成果物作成',
    unknown: '不明',
  };
  return displayNames[intent];
}

/**
 * スキル名の表示名を取得
 */
export function getSkillDisplayName(skill: SkillName): string {
  const displayNames: Record<SkillName, string> = {
    'requirement-analyzer': '要件分析',
    'code-reviewer': 'コードレビュー',
    'error-diagnostician': 'エラー診断',
    'security-auditor': 'セキュリティ監査',
    'api-designer': 'API設計',
    'database-architect': 'DB設計',
    'deployment-orchestrator': 'デプロイ統制',
    'tech-stack-advisor': '技術選定',
  };
  return displayNames[skill];
}
