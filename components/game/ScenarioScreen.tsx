'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Scenario } from '@/types/game';

// 픽셀 배경 이미지 5종
const PIXEL_BACKGROUNDS = [
  '/backgrounds/bg1.png',
  '/backgrounds/bg2.png',
  '/backgrounds/bg3.png',
  '/backgrounds/bg4.png',
  '/backgrounds/bg5.png',
];

interface ScenarioScreenProps {
  scenario: Scenario;
  currentTurn: number;
  totalTurns: number;
  survivors: number;
  totalCharacters: number;
  onSelectCharacter: () => void;
}

export function ScenarioScreen({
  scenario,
  currentTurn,
  totalTurns,
  survivors,
  totalCharacters,
  onSelectCharacter,
}: ScenarioScreenProps) {
  const fullText = scenario.description;
  const [displayed, setDisplayed]     = useState('');
  const [isDone, setIsDone]           = useState(false);
  const intervalRef                   = useRef<ReturnType<typeof setInterval> | null>(null);
  const indexRef                      = useRef(0);

  // 시나리오가 바뀔 때마다 무작위 배경 선택
  const [bgSrc] = useState(
    () => PIXEL_BACKGROUNDS[Math.floor(Math.random() * PIXEL_BACKGROUNDS.length)]
  );

  // 타이핑 완료 처리
  const finishTyping = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setDisplayed(fullText);
    setIsDone(true);
  }, [fullText]);

  // 시나리오가 바뀔 때마다 타이핑 재시작
  useEffect(() => {
    setDisplayed('');
    setIsDone(false);
    indexRef.current = 0;

    // 한 글자씩 35ms 간격으로 출력
    intervalRef.current = setInterval(() => {
      indexRef.current += 1;
      setDisplayed(fullText.slice(0, indexRef.current));
      if (indexRef.current >= fullText.length) finishTyping();
    }, 35);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fullText, finishTyping]);

  // 화면 클릭 → 즉시 전체 출력
  const handleScreenClick = useCallback(() => {
    if (!isDone) {
      finishTyping();
    }
  }, [isDone, finishTyping]);

  const getPhaseLabel = () => {
    if (currentTurn <= 3) return '무작위 단계';
    if (currentTurn <= 5) return '신체조건 단계';
    return '직업/능력 단계';
  };

  const getConditionText = () => {
    const { condition } = scenario;
    switch (condition.type) {
      case 'random':       return '아무 캐릭터나 선택하세요';
      case 'weight_gte':   return `몸무게 ${condition.value}kg 이상`;
      case 'weight_lte':   return `몸무게 ${condition.value}kg 이하`;
      case 'height_gte':   return `키 ${condition.value}cm 이상`;
      case 'height_lte':   return `키 ${condition.value}cm 이하`;
      case 'age_lt':       return `${condition.value}세 미만`;
      case 'age_gte':      return `${condition.value}세 이상`;
      case 'job':          return `직업: ${condition.value}`;
      case 'trait':        return `특수 능력: ${condition.value}`;
      case 'trait_choice': return `선택: ${(condition.value as string[]).join(' 또는 ')}`;
      default:             return '';
    }
  };

  return (
    /* 화면 전체 클릭 → 타이핑 즉시 완료 */
    <div
      className="relative min-h-screen w-full overflow-hidden cursor-pointer select-none"
      onClick={handleScreenClick}
    >
      {/* 픽셀 배경 */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${bgSrc})`,
          backgroundSize: '80px',
          backgroundRepeat: 'repeat',
          imageRendering: 'pixelated',
        }}
      />
      <div className="absolute inset-0 z-0 bg-black/75" />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4">

        {/* 상단 정보 바 — Pretendard(기본) */}
        <div className="absolute left-0 right-0 top-0 z-10 p-4">
          <div className="mx-auto flex max-w-4xl items-center justify-between rounded-lg bg-zinc-900/90 px-6 py-3 backdrop-blur-sm">
            <div className="flex items-center gap-6">
              <span className="text-lg font-bold text-white">
                턴: <span className="text-red-400">{currentTurn}</span> / {totalTurns}
              </span>
              <span className="text-lg font-bold text-white">
                생존자: <span className="text-green-400">{survivors}</span> / {totalCharacters}
              </span>
            </div>
            <div className="rounded bg-zinc-800 px-4 py-1 text-sm text-zinc-300">
              {getPhaseLabel()}
            </div>
          </div>
        </div>

        {/* 메인 카드 */}
        <div className="w-full max-w-3xl">
          <div className="rounded-xl bg-zinc-900/95 p-8 backdrop-blur-sm">

            {/* 제목 — NeoDGM */}
            <h2
              className="mb-6 text-center text-3xl font-bold text-white font-neodgm"
              style={{ fontFamily: "'NeoDGM', monospace" }}
            >
              {scenario.title}
            </h2>

            {/* 설명 타이핑 영역 — NeoDGM */}
            <div
              className="mb-8 min-h-[6rem] text-center text-lg leading-relaxed text-zinc-300"
              style={{ fontFamily: "'NeoDGM', monospace" }}
            >
              {/* 출력 중: 커서 표시 / 완료: 커서 숨김 */}
              <span>{displayed}</span>
              {!isDone && <span className="typing-cursor" />}
            </div>

            {/* 클릭 안내 (타이핑 중일 때만) */}
            {!isDone && (
              <p className="mb-4 text-center text-xs text-zinc-500 animate-pulse">
                화면을 클릭하면 전체 텍스트를 바로 볼 수 있습니다
              </p>
            )}

            {/* 조건 — NeoDGM */}
            <div
              className="mb-8 rounded-lg bg-red-900/30 p-4 text-center"
              style={{ fontFamily: "'NeoDGM', monospace" }}
            >
              <p className="text-sm text-zinc-400">희생 조건</p>
              <p className="mt-1 text-xl font-bold text-red-400">
                {getConditionText()}
              </p>
            </div>

            {/* 폴백 경고 */}
            {scenario.condition.type !== 'random' && (
              <div
                className="mb-6 rounded-lg bg-yellow-900/30 p-4"
                style={{ fontFamily: "'NeoDGM', monospace" }}
              >
                <p className="text-center text-sm text-yellow-300">
                  주의: 조건에 맞는 캐릭터가 이미 희생된 경우,
                  {scenario.fallbackType === 'adjacent'
                    ? ' 그 캐릭터의 인접 캐릭터가 연쇄 희생됩니다.'
                    : ` 무작위로 ${scenario.fallbackCount}명이 희생됩니다.`}
                </p>
              </div>
            )}

            {/* 캐릭터 선택 버튼 — Pretendard(기본) */}
            <button
              onClick={e => { e.stopPropagation(); onSelectCharacter(); }}
              className="w-full rounded-lg bg-red-700 py-4 text-xl font-bold text-white transition-all hover:bg-red-600"
            >
              캐릭터 선택하러 가기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
