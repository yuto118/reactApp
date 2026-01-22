/**
 * JsonViewer - 折りたたみ可能なJSONビューワー
 */

import { useState, useMemo } from 'react';
import { ChevronRight, ChevronDown, Copy } from 'lucide-react';
import { copyWithNotification } from '@/utils/clipboard';

interface JsonViewerProps {
  data: unknown;
  level?: number;
}

type JsonValue = string | number | boolean | null | JsonObject | JsonArray;
type JsonObject = { [key: string]: JsonValue };
type JsonArray = JsonValue[];

export function JsonViewer({ data, level = 0 }: JsonViewerProps) {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  
  const toggleCollapse = (key: string) => {
    setCollapsed(prev => ({ ...prev, [key]: !prev[key] }));
  };
  
  const handleCopy = async (value: unknown) => {
    const jsonString = JSON.stringify(value, null, 2);
    await copyWithNotification(jsonString, 'JSONをコピーしました');
  };
  
  const renderValue = (key: string, value: JsonValue, path: string): JSX.Element => {
    const isCollapsed = collapsed[path];
    
    if (value === null) {
      return (
        <div className="flex items-center gap-2 py-1">
          <span className="text-gray-600 font-mono text-sm">{key}:</span>
          <span className="text-purple-600 font-mono text-sm">null</span>
        </div>
      );
    }
    
    if (typeof value === 'boolean') {
      return (
        <div className="flex items-center gap-2 py-1">
          <span className="text-gray-600 font-mono text-sm">{key}:</span>
          <span className="text-orange-600 font-mono text-sm">{value.toString()}</span>
        </div>
      );
    }
    
    if (typeof value === 'number') {
      return (
        <div className="flex items-center gap-2 py-1">
          <span className="text-gray-600 font-mono text-sm">{key}:</span>
          <span className="text-blue-600 font-mono text-sm">{value}</span>
        </div>
      );
    }
    
    if (typeof value === 'string') {
      return (
        <div className="flex items-start gap-2 py-1">
          <span className="text-gray-600 font-mono text-sm flex-shrink-0">{key}:</span>
          <span className="text-green-600 font-mono text-sm break-all">"{value}"</span>
        </div>
      );
    }
    
    if (Array.isArray(value)) {
      return (
        <div className="py-1">
          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleCollapse(path)}
              className="flex items-center gap-1 text-gray-600 hover:text-gray-900 transition-colors"
            >
              {isCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
              <span className="font-mono text-sm">{key}:</span>
              <span className="text-gray-500 text-xs">Array({value.length})</span>
            </button>
            <button
              onClick={() => handleCopy(value)}
              className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
              title="配列をコピー"
            >
              <Copy className="w-3 h-3" />
            </button>
          </div>
          {!isCollapsed && (
            <div className="ml-4 pl-4 border-l-2 border-gray-200 mt-1">
              {value.map((item, index) => (
                <div key={index}>
                  {renderValue(`[${index}]`, item, `${path}.${index}`)}
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }
    
    if (typeof value === 'object') {
      const entries = Object.entries(value);
      return (
        <div className="py-1">
          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleCollapse(path)}
              className="flex items-center gap-1 text-gray-600 hover:text-gray-900 transition-colors"
            >
              {isCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
              <span className="font-mono text-sm">{key}:</span>
              <span className="text-gray-500 text-xs">Object({entries.length})</span>
            </button>
            <button
              onClick={() => handleCopy(value)}
              className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
              title="オブジェクトをコピー"
            >
              <Copy className="w-3 h-3" />
            </button>
          </div>
          {!isCollapsed && (
            <div className="ml-4 pl-4 border-l-2 border-gray-200 mt-1">
              {entries.map(([k, v]) => (
                <div key={k}>{renderValue(k, v, `${path}.${k}`)}</div>
              ))}
            </div>
          )}
        </div>
      );
    }
    
    return <div className="py-1 text-gray-400 text-sm">不明な型</div>;
  };
  
  const rootEntries = useMemo(() => {
    if (data && typeof data === 'object' && !Array.isArray(data)) {
      return Object.entries(data);
    }
    return [];
  }, [data]);
  
  return (
    <div className="font-mono text-sm">
      <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-200">
        <span className="text-gray-500 text-xs uppercase tracking-wide font-sans">JSON 出力</span>
        <button
          onClick={() => handleCopy(data)}
          className="flex items-center gap-1 px-2 py-1 text-xs text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors"
        >
          <Copy className="w-3 h-3" />
          <span>全体をコピー</span>
        </button>
      </div>
      
      <div className="space-y-1">
        {rootEntries.map(([key, value]) => (
          <div key={key}>
            {renderValue(key, value as JsonValue, key)}
          </div>
        ))}
      </div>
    </div>
  );
}
