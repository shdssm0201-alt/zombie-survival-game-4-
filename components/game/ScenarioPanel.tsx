'use client';

import { Scenario } from '@/types/game';
import { getConditionText } from '@/lib/game-logic';

interface ScenarioPanelProps {
  scenario: Scenario;
  currentTurn: number;
  totalTurns: number;
}

export function ScenarioPanel({ scenario, currentTurn, totalTurns }: ScenarioPanelProps) {
  const conditionText = getConditionText(scenario.condition);
  
  // 카테고리에 따른 색상
  const categoryColors = {
    random: 'bg-blue-900/50 border-blue-600',
    attribute: 'bg-amber-900/50 border-amber-600',
    job: 'bg-emerald-900/50 border-emerald-600',
  };
  
  const categoryLabels = {
    random: '무작위',
    attribute: '신체 조건',
    job: '직업/능력',
  };

  return (
    <div className="flex flex-col gap-4 rounded-lg border border-zinc-700 bg-zinc-900/80 p-4 backdrop-blur-sm">
      {/* 턴 표시 */}
      <div className="flex items-center justify-between">
        <span className={`rounded px-2 py-1 text-xs font-medium ${categoryColors[scenario.category]}`}>
          {categoryLabels[scenario.category]}
        </span>
        <span className="text-lg font-bold text-white">
          턴 {currentTurn} / {totalTurns}
        </span>
      </div>
      
      {/* 시나리오 제목 */}
      <h2 className="text-xl font-bold text-red-400">
        {scenario.title}
      </h2>
      
      {/* 시나리오 설명 */}
      <p className="leading-relaxed text-zinc-200">
        {scenario.description}
      </p>
      
      {/* 조건 표시 */}
      <div className="rounded border border-zinc-600 bg-zinc-800/50 p-3">
        <p className="text-sm text-zinc-400">희생 조건</p>
        <p className="font-medium text-amber-400">{conditionText}</p>
      </div>
      
      {/* 폴백 정보 */}
      <div className="text-xs text-zinc-500">
        {scenario.condition.type !== 'random' && (
          <p>
            * 해당 인물이 없다면{' '}
            {scenario.fallbackType === 'adjacent' 
              ? '인접 캐릭터가 희생됩니다' 
              : `무작위로 ${scenario.fallbackCount}명이 희생됩니다`}
          </p>
        )}
      </div>
    </div>
  );
}
