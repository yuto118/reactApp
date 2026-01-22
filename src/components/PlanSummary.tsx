/**
 * PlanSummary - 分析結果サマリパネル
 */

import { AlertCircle, CheckCircle, TrendingUp } from 'lucide-react';
import type { SkillSelectorOutput } from '@/types/skill-selector';
import { getIntentDisplayName, getSkillDisplayName, getConfidenceLevel } from '@/types/skill-selector';

interface PlanSummaryProps {
  result: SkillSelectorOutput | null;
}

export function PlanSummary({ result }: PlanSummaryProps) {
  if (!result) {
    return (
      <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">サマリ</h2>
        </div>
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center text-gray-400">
            <TrendingUp className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">入力を分析すると、ここに結果が表示されます</p>
          </div>
        </div>
      </div>
    );
  }
  
  const confidenceLevel = getConfidenceLevel(result.confidence);
  const intentDisplayName = getIntentDisplayName(result.detected_intent);
  
  // 意図カテゴリに応じた色設定
  const intentColorMap: Record<string, { bg: string; text: string; border: string }> = {
    incident: { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-300' },
    code_review: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-300' },
    requirements: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-300' },
    security: { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-300' },
    api_design: { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-300' },
    db_design: { bg: 'bg-indigo-100', text: 'text-indigo-800', border: 'border-indigo-300' },
    deploy: { bg: 'bg-pink-100', text: 'text-pink-800', border: 'border-pink-300' },
    tech_stack: { bg: 'bg-cyan-100', text: 'text-cyan-800', border: 'border-cyan-300' },
    deliverable: { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-300' },
    unknown: { bg: 'bg-gray-100', text: 'text-gray-800', border: 'border-gray-300' },
  };
  
  const intentColors = intentColorMap[result.detected_intent] ?? intentColorMap.unknown;
  
  // 信頼度レベルに応じた色設定
  const confidenceColorMap: Record<typeof confidenceLevel, { bg: string; text: string }> = {
    high: { bg: 'bg-green-500', text: 'text-green-700' },
    medium: { bg: 'bg-yellow-500', text: 'text-yellow-700' },
    low: { bg: 'bg-red-500', text: 'text-red-700' },
  };
  
  const confidenceColors = confidenceColorMap[confidenceLevel];
  
  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">サマリ</h2>
      </div>
      
      <div className="flex-1 p-4 space-y-4 overflow-y-auto">
        {/* 検出された意図 */}
        <div>
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            検出された意図
          </label>
          <div className="mt-2">
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${intentColors.bg} ${intentColors.text} ${intentColors.border}`}>
              {intentDisplayName}
            </span>
          </div>
        </div>
        
        {/* 信頼度 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              信頼度
            </label>
            <span className={`text-sm font-semibold ${confidenceColors.text}`}>
              {(result.confidence * 100).toFixed(0)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className={`h-2.5 rounded-full transition-all duration-500 ${confidenceColors.bg}`}
              style={{ width: `${result.confidence * 100}%` }}
            />
          </div>
          <div className="mt-1 text-xs text-gray-500">
            {confidenceLevel === 'high' && '高信頼度 - 即実行可能'}
            {confidenceLevel === 'medium' && '中信頼度 - 確認推奨'}
            {confidenceLevel === 'low' && '低信頼度 - 要質問'}
          </div>
        </div>
        
        {/* 推奨スキルシーケンス */}
        <div>
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            推奨スキル ({result.recommended_sequence.length})
          </label>
          <div className="mt-2 space-y-2">
            {result.recommended_sequence.map((skill, index) => (
              <div
                key={index}
                className="flex items-start gap-2 p-3 bg-gray-50 rounded-md border border-gray-200"
              >
                <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-blue-600 text-white rounded-full text-xs font-bold">
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm text-gray-900">
                    {getSkillDisplayName(skill.skill)}
                  </div>
                  <div className="text-xs text-gray-600 mt-1 line-clamp-2">
                    {skill.why}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* ユーザーへの質問 */}
        {result.questions_to_user.length > 0 && (
          <div>
            <label className="text-xs font-medium text-gray-500 uppercase tracking-wide flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              確認事項 ({result.questions_to_user.length})
            </label>
            <div className="mt-2 space-y-2">
              {result.questions_to_user.map((question, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2 p-2 bg-yellow-50 rounded-md border border-yellow-200"
                >
                  <span className="text-yellow-600 text-xs font-bold mt-0.5">Q{index + 1}</span>
                  <p className="text-xs text-gray-700 flex-1">{question}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* 引き渡しノート */}
        {result.handoff_notes.length > 0 && (
          <div>
            <label className="text-xs font-medium text-gray-500 uppercase tracking-wide flex items-center gap-1">
              <CheckCircle className="w-3 h-3" />
              次工程への引き渡し
            </label>
            <div className="mt-2 space-y-2">
              {result.handoff_notes.map((note, index) => (
                <div
                  key={index}
                  className="p-2 bg-green-50 rounded-md border border-green-200"
                >
                  <p className="text-xs text-gray-700">{note}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
