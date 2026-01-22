/**
 * App - メインアプリケーション
 * 3カラムレイアウトのSkill Orchestrator Dashboard
 */

import { useState } from 'react';
import { InputPanel } from '@/components/InputPanel';
import { PlanSummary } from '@/components/PlanSummary';
import { DetailsPanel } from '@/components/DetailsPanel';
import { analyzeInput } from '@/lib/orchestrator';
import type { SkillSelectorOutput } from '@/types/skill-selector';

function App() {
  const [result, setResult] = useState<SkillSelectorOutput | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const handleAnalyze = async (input: string) => {
    setIsAnalyzing(true);
    
    // 分析処理をシミュレート（実際の処理感を出すため少し遅延）
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const output = analyzeInput(input);
    setResult(output);
    setIsAnalyzing(false);
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* ヘッダー */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-[1920px] mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Skill Orchestrator Dashboard
              </h1>
              <p className="text-sm text-gray-500">
                司令塔UI - 適切なスキルを自動選定
              </p>
            </div>
          </div>
        </div>
      </header>
      
      {/* メインコンテンツ - 3カラムレイアウト */}
      <main className="max-w-[1920px] mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-140px)]">
          {/* 左カラム: 入力パネル */}
          <div className="lg:col-span-1">
            <InputPanel onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
          </div>
          
          {/* 中央カラム: サマリパネル */}
          <div className="lg:col-span-1">
            <PlanSummary result={result} />
          </div>
          
          {/* 右カラム: 詳細パネル */}
          <div className="lg:col-span-1">
            <DetailsPanel result={result} />
          </div>
        </div>
      </main>
      
      {/* フッター */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 px-6">
        <div className="max-w-[1920px] mx-auto flex items-center justify-between text-xs text-gray-500">
          <div>
            Powered by <span className="font-semibold">skill-selector</span>
          </div>
          <div>
            TypeScript + React + Vite + Tailwind CSS
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
