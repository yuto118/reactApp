/**
 * InputPanel - ユーザー入力パネル
 */

import { useState } from 'react';
import { Send, ChevronDown } from 'lucide-react';
import { getAllPresetScenarios, getPresetScenario } from '@/lib/mock-data';

interface InputPanelProps {
  onAnalyze: (input: string) => void;
  isAnalyzing?: boolean;
}

export function InputPanel({ onAnalyze, isAnalyzing = false }: InputPanelProps) {
  const [input, setInput] = useState('');
  const [showPresets, setShowPresets] = useState(false);
  
  const presets = getAllPresetScenarios();
  
  const handleSubmit = () => {
    if (input.trim()) {
      onAnalyze(input);
    }
  };
  
  const handlePresetSelect = (presetId: string) => {
    const preset = getPresetScenario(presetId);
    if (preset) {
      setInput(preset.input);
      setShowPresets(false);
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Ctrl+Enter で送信
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      handleSubmit();
    }
  };
  
  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">入力</h2>
        <p className="text-sm text-gray-500 mt-1">
          依頼内容、エラーログ、要望などを入力してください
        </p>
      </div>
      
      <div className="flex-1 p-4 flex flex-col gap-3">
        <div className="relative">
          <button
            onClick={() => setShowPresets(!showPresets)}
            className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-md transition-colors border border-gray-200"
          >
            <span>プリセットを選択</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${showPresets ? 'rotate-180' : ''}`} />
          </button>
          
          {showPresets && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-md shadow-lg z-10 max-h-64 overflow-y-auto">
              {presets.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => handlePresetSelect(preset.id)}
                  className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0"
                >
                  <div className="font-medium text-gray-900 text-sm">{preset.name}</div>
                  <div className="text-xs text-gray-500 mt-1">{preset.description}</div>
                </button>
              ))}
            </div>
          )}
        </div>
        
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="例: 本番で500エラーが出ています&#10;例: このPRをレビューしてください&#10;例: 請求書処理を自動化したい"
          className="flex-1 w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
          disabled={isAnalyzing}
        />
        
        <div className="flex items-center justify-between">
          <div className="text-xs text-gray-500">
            <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Ctrl</kbd> + <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Enter</kbd> で送信
          </div>
          
          <button
            onClick={handleSubmit}
            disabled={!input.trim() || isAnalyzing}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            {isAnalyzing ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>分析中...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>分析</span>
              </>
            )}
          </button>
        </div>
      </div>
      
      <div className="p-4 bg-gray-50 border-t border-gray-200 rounded-b-lg">
        <div className="text-xs text-gray-600">
          <p className="font-medium mb-1">入力例:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>エラーログとスタックトレース</li>
            <li>Pull Request の diff</li>
            <li>顧客からの要望や相談内容</li>
            <li>セキュリティ監査の依頼</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
