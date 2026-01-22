/**
 * DetailsPanel - 詳細情報パネル（タブ切替）
 */

import { useState } from 'react';
import { FileText, HelpCircle, ArrowRight, Code2, AlertTriangle, Shield, Database, Cloud, Wrench, Layers } from 'lucide-react';
import type { SkillSelectorOutput, SkillName } from '@/types/skill-selector';
import { getSkillDisplayName } from '@/types/skill-selector';
import { JsonViewer } from './JsonViewer';

interface DetailsPanelProps {
  result: SkillSelectorOutput | null;
}

type TabId = 'skills' | 'questions' | 'handoff' | 'json';

const SKILL_ICONS: Record<SkillName, React.ComponentType<{ className?: string }>> = {
  'requirement-analyzer': FileText,
  'code-reviewer': Code2,
  'error-diagnostician': AlertTriangle,
  'security-auditor': Shield,
  'api-designer': Layers,
  'database-architect': Database,
  'deployment-orchestrator': Cloud,
  'tech-stack-advisor': Wrench,
};

export function DetailsPanel({ result }: DetailsPanelProps) {
  const [activeTab, setActiveTab] = useState<TabId>('skills');
  
  const tabs: Array<{ id: TabId; label: string; icon: React.ReactNode }> = [
    { id: 'skills', label: 'スキル詳細', icon: <FileText className="w-4 h-4" /> },
    { id: 'questions', label: '質問', icon: <HelpCircle className="w-4 h-4" /> },
    { id: 'handoff', label: '引き渡し', icon: <ArrowRight className="w-4 h-4" /> },
    { id: 'json', label: 'JSON', icon: <Code2 className="w-4 h-4" /> },
  ];
  
  if (!result) {
    return (
      <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">詳細</h2>
        </div>
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center text-gray-400">
            <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">分析結果の詳細がここに表示されます</p>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-gray-200">
      {/* タブヘッダー */}
      <div className="border-b border-gray-200">
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>
      
      {/* タブコンテンツ */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'skills' && (
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-900">推奨スキル実行シーケンス</h3>
            {result.recommended_sequence.map((skill, index) => {
              const Icon = SKILL_ICONS[skill.skill];
              return (
                <div
                  key={index}
                  className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-blue-600 text-white rounded-full text-sm font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <Icon className="w-5 h-5 text-blue-600" />
                        <h4 className="font-semibold text-gray-900">
                          {getSkillDisplayName(skill.skill)}
                        </h4>
                      </div>
                      <p className="text-sm text-gray-700 mb-3">{skill.why}</p>
                      
                      {skill.confirm_before_run.length > 0 && (
                        <div className="mb-3">
                          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                            実行前の確認事項
                          </p>
                          <ul className="space-y-1">
                            {skill.confirm_before_run.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                                <span className="text-yellow-600 mt-0.5">•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      <div>
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                          期待される成果物
                        </p>
                        <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded">
                          {skill.expected_output}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            {result.recommended_sequence.length === 0 && (
              <div className="text-center py-8 text-gray-400">
                <p className="text-sm">推奨スキルがありません</p>
              </div>
            )}
          </div>
        )}
        
        {activeTab === 'questions' && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-900">ユーザーへの確認質問</h3>
            {result.questions_to_user.length > 0 ? (
              <div className="space-y-3">
                {result.questions_to_user.map((question, index) => (
                  <div
                    key={index}
                    className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-yellow-500 text-white rounded-full text-sm font-bold">
                        Q{index + 1}
                      </div>
                      <p className="flex-1 text-sm text-gray-700 pt-1">{question}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-400">
                <HelpCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p className="text-sm">確認事項はありません</p>
                <p className="text-xs mt-1">高信頼度で実行可能です</p>
              </div>
            )}
          </div>
        )}
        
        {activeTab === 'handoff' && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-900">次工程への引き渡し情報</h3>
            {result.handoff_notes.length > 0 ? (
              <div className="space-y-3">
                {result.handoff_notes.map((note, index) => (
                  <div
                    key={index}
                    className="p-4 bg-green-50 border border-green-200 rounded-lg"
                  >
                    <div className="flex items-start gap-3">
                      <ArrowRight className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <p className="flex-1 text-sm text-gray-700">{note}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-400">
                <ArrowRight className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p className="text-sm">引き渡し情報はありません</p>
              </div>
            )}
          </div>
        )}
        
        {activeTab === 'json' && (
          <div>
            <JsonViewer data={result} />
          </div>
        )}
      </div>
    </div>
  );
}
