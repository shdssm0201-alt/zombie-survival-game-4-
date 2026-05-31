'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Character, TurnResult, GameStatistics } from '@/types/game';
import { INITIAL_CHARACTERS, BACKGROUND_IMAGES } from '@/lib/game-data';
import { loadStatistics, recordGameResult } from '@/lib/statistics';

interface Props {
  characters: Character[];
  turnResults: TurnResult[];
  onPlayAgain: () => void;
  onGoHome: () => void;
}

const neodgm: React.CSSProperties = { fontFamily: "'NeoDGM', monospace" };

export function MobileResultScreen({ characters, turnResults, onPlayAgain, onGoHome }: Props) {
  const [statistics, setStatistics] = useState<GameStatistics | null>(null);
  const [tab, setTab] = useState<'result' | 'turns' | 'stats'>('result');

  const survivors = characters.filter(c => c.isAlive);
  const sacrificed = characters.filter(c => !c.isAlive);

  useEffect(() => {
    const stats = recordGameResult(sacrificed.map(c => c.id), survivors.map(c => c.id));
    setStatistics(stats);
  }, []);

  return (
    <div className="relative flex min-h-dvh flex-col bg-zinc-950">
      {/* 배경 */}
      <div className="fixed inset-0 -z-10 opacity-30">
        <Image src={BACKGROUND_IMAGES.game} alt="" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* 헤더 */}
      <div className="shrink-0 px-4 pt-6 pb-2 text-center" style={neodgm}>
        <h1 className="text-3xl font-bold text-white">게임 종료</h1>
        <p className="mt-1 text-lg text-zinc-300">
          <span className="text-green-400 text-2xl font-bold">{survivors.length}</span>
          <span className="text-zinc-500"> / 12 </span>명 생존
        </p>
      </div>

      {/* 탭 */}
      <div className="flex shrink-0 gap-1 border-b border-zinc-700 px-4 pb-0">
        {(['result', 'turns', 'stats'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`flex-1 rounded-t-lg py-2 text-sm font-medium transition-colors ${
              tab === t ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'
            }`}>
            {t === 'result' ? '결과' : t === 'turns' ? '턴 기록' : '통계'}
          </button>
        ))}
      </div>

      {/* 탭 콘텐츠 */}
      <div className="flex-1 overflow-y-auto px-4 py-4">

        {tab === 'result' && (
          <div className="space-y-4">
            {/* 생존자 */}
            <div className="rounded-lg border border-green-800 bg-green-900/20 p-3">
              <h2 className="mb-2 font-bold text-green-400" style={neodgm}>생존자 ({survivors.length}명)</h2>
              <div className="grid grid-cols-4 gap-1.5">
                {survivors.map(c => (
                  <div key={c.id} className="relative aspect-square overflow-hidden rounded-lg">
                    <Image src={c.imageUrl} alt={c.job} fill className="object-cover object-top" sizes="20vw" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-0.5">
                      <p className="truncate text-center text-[9px] text-white" style={neodgm}>{c.job}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* 희생자 */}
            <div className="rounded-lg border border-red-800 bg-red-900/20 p-3">
              <h2 className="mb-2 font-bold text-red-400" style={neodgm}>희생자 ({sacrificed.length}명)</h2>
              <div className="grid grid-cols-4 gap-1.5">
                {sacrificed.map(c => (
                  <div key={c.id} className="relative aspect-square overflow-hidden rounded-lg opacity-60 grayscale">
                    <Image src={c.imageUrl} alt={c.job} fill className="object-cover object-top" sizes="20vw" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-0.5">
                      <p className="truncate text-center text-[9px] text-white" style={neodgm}>{c.job}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'turns' && (
          <div className="space-y-2">
            {turnResults.map((r, i) => (
              <div key={i} className="rounded-lg bg-zinc-800/70 px-3 py-2.5" style={neodgm}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-zinc-700 px-1.5 py-0.5 text-xs text-zinc-300">턴 {r.turn}</span>
                    <span className="text-sm text-white">{r.scenario.title}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {r.isFallback && (
                      <span className="rounded bg-amber-800 px-1.5 py-0.5 text-[10px] text-amber-200">연쇄</span>
                    )}
                    <span className="text-sm text-red-400">{r.sacrificedIds.length}명</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'stats' && statistics && (
          <div className="space-y-1.5">
            <p className="mb-2 text-center text-sm text-zinc-400" style={neodgm}>
              총 {statistics.totalGames}게임 누적
            </p>
            {INITIAL_CHARACTERS.map(c => {
              const sc = statistics.sacrificeCount[c.id] || 0;
              const sv = statistics.survivalCount[c.id]  || 0;
              const rate = statistics.totalGames > 0 ? Math.round((sc / statistics.totalGames) * 100) : 0;
              return (
                <div key={c.id} className="rounded-lg bg-zinc-800/70 px-3 py-2" style={neodgm}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white">{c.job}</span>
                    <div className="flex gap-3 text-xs">
                      <span className="text-red-400">희생 {sc}</span>
                      <span className="text-green-400">생존 {sv}</span>
                      <span className="text-zinc-400">{rate}%</span>
                    </div>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-700">
                    <div className="h-full rounded-full bg-red-500 transition-all" style={{ width: `${rate}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 하단 버튼 */}
      <div className="shrink-0 flex gap-3 p-4 pb-6">
        <button onClick={onPlayAgain}
          className="flex-1 rounded-lg bg-red-700 py-3.5 text-base font-bold text-white active:bg-red-600">
          다시 플레이
        </button>
        <button onClick={onGoHome}
          className="flex-1 rounded-lg border border-zinc-600 bg-zinc-800 py-3.5 text-base font-medium text-zinc-200 active:bg-zinc-700">
          홈으로
        </button>
      </div>
    </div>
  );
}
