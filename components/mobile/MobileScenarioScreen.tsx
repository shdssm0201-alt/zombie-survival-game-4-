'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Scenario } from '@/types/game';

const PIXEL_BACKGROUNDS = [
  '/backgrounds/bg1.png',
  '/backgrounds/bg2.png',
  '/backgrounds/bg3.png',
  '/backgrounds/bg4.png',
  '/backgrounds/bg5.png',
];

interface Props {
  scenario: Scenario;
  currentTurn: number;
  totalTurns: number;
  survivors: number;
  totalCharacters: number;
  onSelectCharacter: () => void;
}

export function MobileScenarioScreen({
  scenario, currentTurn, totalTurns, survivors, totalCharacters, onSelectCharacter,
}: Props) {
  const fullText = scenario.description;
  const [displayed, setDisplayed] = useState('');
  const [isDone, setIsDone] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const indexRef = useRef(0);
  const [bgSrc] = useState(
    () => PIXEL_BACKGROUNDS[Math.floor(Math.random() * PIXEL_BACKGROUNDS.length)]
  );

  const finishTyping = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setDisplayed(fullText);
    setIsDone(true);
  }, [fullText]);

  useEffect(() => {
    setDisplayed('');
    setIsDone(false);
    indexRef.current = 0;
    intervalRef.current = setInterval(() => {
      indexRef.current += 1;
      setDisplayed(fullText.slice(0, indexRef.current));
      if (indexRef.current >= fullText.length) finishTyping();
    }, 35);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [fullText, finishTyping]);

  const handleTap = useCallback(() => {
    if (!isDone) finishTyping();
  }, [isDone, finishTyping]);

  const getPhaseLabel = () => {
    if (currentTurn <= 3) return '무작위';
    if (currentTurn <= 5) return '신체조건';
    return '직업/능력';
  };

  const getConditionText = () => {
    const { condition } = scenario;
    switch (condition.type) {
      case 'random':       return '아무 캐릭터나 선택';
      case 'weight_gte':   return `몸무게 ${condition.value}kg 이상`;
      case 'weight_lte':   return `몸무게 ${condition.value}kg 이하`;
      case 'height_gte':   return `키 ${condition.value}cm 이상`;
      case 'height_lte':   return `키 ${condition.value}cm 이하`;
      case 'age_lt':       return `${condition.value}세 미만`;
      case 'age_gte':      return `${condition.value}세 이상`;
      case 'job':          return `직업: ${condition.value}`;
      case 'trait':        return `특수능력: ${condition.value}`;
      case 'trait_choice': return `선택: ${(condition.value as string[]).join(' 또는 ')}`;
      default:             return '';
    }
  };

  return (
    <div
      className="relative min-h-dvh w-full cursor-pointer select-none overflow-hidden"
      onClick={handleTap}
    >
      {/* 픽셀 배경 */}
      <div className="absolute inset-0 z-0" style={{
        backgroundImage: `url(${bgSrc})`,
        backgroundSize: '60px',
        backgroundRepeat: 'repeat',
        imageRendering: 'pixelated',
      }} />
      <div className="absolute inset-0 z-0 bg-black/80" />

      <div className="relative z-10 flex min-h-dvh flex-col px-4 pb-6 pt-4">

        {/* 상단 상태 바 */}
        <div className="mb-4 flex items-center justify-between rounded-lg bg-zinc-900/90 px-4 py-2 text-sm backdrop-blur-sm">
          <span className="font-bold text-white">
            턴 <span className="text-red-400">{currentTurn}</span>/{totalTurns}
            &nbsp;·&nbsp;
            생존 <span className="text-green-400">{survivors}</span>/{totalCharacters}
          </span>
          <span className="rounded bg-zinc-700 px-2 py-0.5 text-xs text-zinc-300">{getPhaseLabel()}</span>
        </div>

        {/* 메인 카드 */}
        <div className="flex flex-1 flex-col rounded-xl bg-zinc-900/95 p-5 backdrop-blur-sm">

          {/* 제목 */}
          <h2 className="mb-4 text-center text-2xl font-bold text-white"
            style={{ fontFamily: "'NeoDGM', monospace" }}>
            {scenario.title}
          </h2>

          {/* 타이핑 본문 */}
          <div className="mb-4 flex-1 text-base leading-relaxed text-zinc-300"
            style={{ fontFamily: "'NeoDGM', monospace" }}>
            <span>{displayed}</span>
            {!isDone && <span className="typing-cursor" />}
          </div>

          {!isDone && (
            <p className="mb-3 animate-pulse text-center text-xs text-zinc-500">
              화면을 탭하면 전체 텍스트를 바로 볼 수 있습니다
            </p>
          )}

          {/* 조건 */}
          <div className="mb-3 rounded-lg bg-red-900/40 px-4 py-3 text-center"
            style={{ fontFamily: "'NeoDGM', monospace" }}>
            <p className="text-xs text-zinc-400">희생 조건</p>
            <p className="mt-0.5 text-lg font-bold text-red-400">{getConditionText()}</p>
          </div>

          {/* 폴백 경고 */}
          {scenario.condition.type !== 'random' && (
            <div className="mb-4 rounded-lg bg-yellow-900/30 px-4 py-2"
              style={{ fontFamily: "'NeoDGM', monospace" }}>
              <p className="text-center text-xs text-yellow-300">
                조건 캐릭터 부재 시&nbsp;
                {scenario.fallbackType === 'adjacent'
                  ? '인접 캐릭터 연쇄 희생'
                  : `무작위 ${scenario.fallbackCount}명 희생`}
              </p>
            </div>
          )}

          {/* 선택 버튼 */}
          <button
            onClick={e => { e.stopPropagation(); onSelectCharacter(); }}
            className="w-full rounded-lg bg-red-700 py-4 text-lg font-bold text-white transition-all active:bg-red-600"
          >
            캐릭터 선택하러 가기
          </button>
        </div>
      </div>
    </div>
  );
}
