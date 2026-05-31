'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Character, TurnResult, GameStatistics } from '@/types/game';
import { INITIAL_CHARACTERS, BACKGROUND_IMAGES } from '@/lib/game-data';
import { loadStatistics, recordGameResult } from '@/lib/statistics';

interface ResultScreenProps {
  characters: Character[];
  turnResults: TurnResult[];
  onPlayAgain: () => void;
  onGoHome: () => void;
}

// NeoDGM 폰트 인라인 스타일 상수
const neodgm: React.CSSProperties = { fontFamily: "'NeoDGM', monospace" };

export function ResultScreen({
  characters,
  turnResults,
  onPlayAgain,
  onGoHome,
}: ResultScreenProps) {
  const [statistics, setStatistics] = useState<GameStatistics | null>(null);

  const survivors = characters.filter(c => c.isAlive);
  const sacrificed = characters.filter(c => !c.isAlive);

  useEffect(() => {
    const sacrificedIds = sacrificed.map(c => c.id);
    const survivedIds   = survivors.map(c => c.id);
    const stats = recordGameResult(sacrificedIds, survivedIds);
    setStatistics(stats);
  }, []);

  return (
    <div className="relative min-h-screen w-full">
      {/* 배경 */}
      <div className="fixed inset-0 -z-10">
        <Image src={BACKGROUND_IMAGES.game} alt="배경" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="mx-auto max-w-4xl p-4 py-8">

        {/* ── 결과 헤더 — NeoDGM ── */}
        <div className="mb-8 text-center" style={neodgm}>
          <h1 className="mb-4 text-4xl font-bold text-white">게임 종료</h1>
          <div className="mb-4">
            <span className="text-6xl font-bold text-green-400">{survivors.length}</span>
            <span className="text-3xl text-zinc-400"> / 12 생존</span>
          </div>
        </div>

        {/* ── 생존자 / 희생자 섹션 — NeoDGM ── */}
        <div className="mb-8 grid gap-4 md:grid-cols-2">
          {/* 생존자 */}
          <div className="rounded-lg border border-green-700 bg-green-900/30 p-4">
            <h2 className="mb-4 text-xl font-bold text-green-400" style={neodgm}>
              생존자 ({survivors.length}명)
            </h2>
            <div className="grid grid-cols-3 gap-2">
              {survivors.map(char => (
                <div key={char.id} className="relative aspect-square overflow-hidden rounded-lg">
                  <Image src={char.imageUrl} alt={char.job} fill className="object-cover object-top" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-1">
                    <p className="truncate text-xs font-medium text-white" style={neodgm}>{char.job}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 희생자 */}
          <div className="rounded-lg border border-red-700 bg-red-900/30 p-4">
            <h2 className="mb-4 text-xl font-bold text-red-400" style={neodgm}>
              희생자 ({sacrificed.length}명)
            </h2>
            <div className="grid grid-cols-3 gap-2">
              {sacrificed.map(char => (
                <div key={char.id} className="relative aspect-square overflow-hidden rounded-lg opacity-60 grayscale">
                  <Image src={char.imageUrl} alt={char.job} fill className="object-cover object-top" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-1">
                    <p className="truncate text-xs font-medium text-white" style={neodgm}>{char.job}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── 턴별 기록 — NeoDGM ── */}
        <div className="mb-8 rounded-lg border border-zinc-700 bg-zinc-900/80 p-4">
          <h2 className="mb-4 text-xl font-bold text-white" style={neodgm}>턴별 기록</h2>
          <div className="space-y-2">
            {turnResults.map((result, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded bg-zinc-800/50 px-3 py-2"
                style={neodgm}
              >
                <div className="flex items-center gap-3">
                  <span className="rounded bg-zinc-700 px-2 py-0.5 text-sm font-medium text-zinc-300">
                    턴 {result.turn}
                  </span>
                  <span className="text-sm text-zinc-300">{result.scenario.title}</span>
                </div>
                <div className="flex items-center gap-2">
                  {result.isFallback && (
                    <span className="rounded bg-amber-800 px-2 py-0.5 text-xs text-amber-200">
                      연쇄/무작위
                    </span>
                  )}
                  <span className="text-sm text-red-400">{result.sacrificedIds.length}명 희생</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── 누적 통계 — NeoDGM ── */}
        {statistics && (
          <div className="mb-8 rounded-lg border border-zinc-700 bg-zinc-900/80 p-4">
            <h2 className="mb-4 text-xl font-bold text-white" style={neodgm}>
              누적 통계 (총 {statistics.totalGames}게임)
            </h2>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
              {INITIAL_CHARACTERS.map(char => {
                const sacrificeCount = statistics.sacrificeCount[char.id] || 0;
                const survivalCount  = statistics.survivalCount[char.id]  || 0;
                const sacrificeRate  = statistics.totalGames > 0
                  ? Math.round((sacrificeCount / statistics.totalGames) * 100)
                  : 0;
                return (
                  <div key={char.id} className="rounded bg-zinc-800 p-2 text-center" style={neodgm}>
                    <p className="text-sm font-medium text-white">{char.job}</p>
                    <div className="mt-1 flex justify-center gap-2 text-xs">
                      <span className="text-red-400">희생 {sacrificeCount}</span>
                      <span className="text-green-400">생존 {survivalCount}</span>
                    </div>
                    <p className="text-xs text-zinc-500">희생률 {sacrificeRate}%</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── 버튼 — Pretendard(기본) ── */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={onPlayAgain}
            className="rounded-lg bg-red-700 px-8 py-3 text-lg font-bold text-white transition-all hover:bg-red-600"
          >
            다시 플레이
          </button>
          <button
            onClick={onGoHome}
            className="rounded-lg border border-zinc-600 bg-zinc-800 px-8 py-3 text-lg font-medium text-zinc-200 transition-all hover:bg-zinc-700"
          >
            홈으로
          </button>
        </div>

      </div>
    </div>
  );
}
