'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { GameStatistics } from '@/types/game';
import { INITIAL_CHARACTERS, BACKGROUND_IMAGES, LOGO_IMAGE } from '@/lib/game-data';
import { loadStatistics, resetStatistics } from '@/lib/statistics';

interface StatisticsScreenProps {
  onBack: () => void;
}

export function StatisticsScreen({ onBack }: StatisticsScreenProps) {
  const [statistics, setStatistics] = useState<GameStatistics | null>(null);
  
  useEffect(() => {
    setStatistics(loadStatistics());
  }, []);

  const handleReset = () => {
    if (confirm('모든 통계를 초기화하시겠습니까?')) {
      resetStatistics();
      setStatistics(loadStatistics());
    }
  };

  if (!statistics) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-900">
        <p className="text-white">로딩 중...</p>
      </div>
    );
  }

  // 희생률 기준 정렬
  const sortedCharacters = [...INITIAL_CHARACTERS].sort((a, b) => {
    const rateA = statistics.totalGames > 0 
      ? (statistics.sacrificeCount[a.id] || 0) / statistics.totalGames 
      : 0;
    const rateB = statistics.totalGames > 0 
      ? (statistics.sacrificeCount[b.id] || 0) / statistics.totalGames 
      : 0;
    return rateB - rateA;
  });

  return (
    <div className="relative min-h-screen w-full">
      {/* 배경 */}
      <div className="fixed inset-0 -z-10">
        <Image
          src={BACKGROUND_IMAGES.start}
          alt="배경"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>
      
      <div className="mx-auto max-w-4xl p-4 py-8">
        {/* 헤더 */}
        <div className="mb-8 text-center">
          <Image
            src={LOGO_IMAGE}
            alt="Out of Them"
            width={200}
            height={150}
            className="mx-auto mb-4"
          />
          <h1 className="text-3xl font-bold text-white">게임 통계</h1>
          <p className="mt-2 text-zinc-400">
            총 {statistics.totalGames}번의 게임이 플레이되었습니다
          </p>
        </div>
        
        {statistics.totalGames === 0 ? (
          <div className="rounded-lg border border-zinc-700 bg-zinc-900/80 p-8 text-center">
            <p className="text-xl text-zinc-400">아직 플레이 기록이 없습니다.</p>
            <p className="mt-2 text-zinc-500">게임을 플레이하면 통계가 기록됩니다.</p>
          </div>
        ) : (
          <>
            {/* 캐릭터별 통계 */}
            <div className="mb-8 rounded-lg border border-zinc-700 bg-zinc-900/80 p-4">
              <h2 className="mb-4 text-xl font-bold text-white">
                캐릭터별 통계 (희생률 순)
              </h2>
              <div className="space-y-3">
                {sortedCharacters.map((char, idx) => {
                  const sacrificeCount = statistics.sacrificeCount[char.id] || 0;
                  const survivalCount = statistics.survivalCount[char.id] || 0;
                  const sacrificeRate = statistics.totalGames > 0
                    ? Math.round((sacrificeCount / statistics.totalGames) * 100)
                    : 0;
                  
                  return (
                    <div 
                      key={char.id}
                      className="flex items-center gap-4 rounded bg-zinc-800/50 p-3"
                    >
                      <span className="w-6 text-center text-sm font-bold text-zinc-500">
                        {idx + 1}
                      </span>
                      <div className="relative h-12 w-12 overflow-hidden rounded-full">
                        <Image
                          src={char.imageUrl}
                          alt={char.job}
                          fill
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-white">{char.job}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-red-400">{sacrificeRate}%</p>
                            <p className="text-xs text-zinc-500">
                              희생 {sacrificeCount} / 생존 {survivalCount}
                            </p>
                          </div>
                        </div>
                        {/* 희생률 바 */}
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-700">
                          <div 
                            className="h-full rounded-full bg-gradient-to-r from-red-600 to-red-400 transition-all"
                            style={{ width: `${sacrificeRate}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* 마지막 플레이 */}
            {statistics.lastPlayed && (
              <p className="mb-4 text-center text-sm text-zinc-500">
                마지막 플레이: {new Date(statistics.lastPlayed).toLocaleString('ko-KR')}
              </p>
            )}
          </>
        )}
        
        {/* 버튼 그룹 */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={onBack}
            className="rounded-lg bg-zinc-700 px-8 py-3 text-lg font-medium text-white transition-all hover:bg-zinc-600"
          >
            돌아가기
          </button>
          {statistics.totalGames > 0 && (
            <button
              onClick={handleReset}
              className="rounded-lg border border-red-700 bg-transparent px-8 py-3 text-lg font-medium text-red-400 transition-all hover:bg-red-900/30"
            >
              통계 초기화
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
