'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { Character } from '@/types/game';
import { BACKGROUND_IMAGES } from '@/lib/game-data';

type SortOption = 'age' | 'height' | 'weight';

interface Props {
  characters: Character[];
  selectedCharacterId: number | null;
  onSelectCharacter: (id: number) => void;
  onConfirm: () => void;
  onBack: () => void;
  currentCondition?: { type: string; value?: number | string | string[] } | null;
  disabledIds?: number[];
}

export function MobileCharacterSelectScreen({
  characters, selectedCharacterId, onSelectCharacter, onConfirm, onBack,
  currentCondition, disabledIds = [],
}: Props) {
  const [sortOption, setSortOption] = useState<SortOption>('age');

  const selectedCharacter = useMemo(
    () => characters.find(c => c.id === selectedCharacterId) || null,
    [characters, selectedCharacterId]
  );

  const sortedCharacters = useMemo(() => {
    const s = [...characters];
    if (sortOption === 'age')    s.sort((a, b) => b.age    - a.age);
    if (sortOption === 'height') s.sort((a, b) => b.height - a.height);
    if (sortOption === 'weight') s.sort((a, b) => b.weight - a.weight);
    return s;
  }, [characters, sortOption]);

  const matchesCondition = (c: Character) => {
    if (!currentCondition || currentCondition.type === 'random') return true;
    switch (currentCondition.type) {
      case 'weight_gte':   return c.weight >= (currentCondition.value as number);
      case 'weight_lte':   return c.weight <= (currentCondition.value as number);
      case 'height_gte':   return c.height >= (currentCondition.value as number);
      case 'height_lte':   return c.height <= (currentCondition.value as number);
      case 'age_lt':       return c.age    <  (currentCondition.value as number);
      case 'age_gte':      return c.age    >= (currentCondition.value as number);
      case 'job':          return c.job          === currentCondition.value;
      case 'trait':        return c.specialTrait === currentCondition.value;
      case 'trait_choice': return (currentCondition.value as string[]).includes(c.specialTrait || '');
      default:             return true;
    }
  };

  return (
    <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-zinc-950">
      {/* 배경 희미하게 */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <Image src={BACKGROUND_IMAGES.game} alt="" fill className="object-cover" />
      </div>

      {/* ── 상단 헤더 ── */}
      <div className="flex shrink-0 items-center justify-between bg-zinc-900/95 px-3 py-2">
        <button onClick={onBack} className="rounded bg-zinc-700 px-3 py-1.5 text-xs text-zinc-300 active:bg-zinc-600">
          ← 돌아가기
        </button>
        <span className="text-sm font-bold text-white">캐릭터 선택</span>
        {/* 정렬 버튼 */}
        <div className="flex gap-1">
          {(['age', 'height', 'weight'] as const).map(opt => (
            <button key={opt} onClick={() => setSortOption(opt)}
              className={`rounded px-2 py-1 text-[10px] ${sortOption === opt ? 'bg-red-700 text-white' : 'bg-zinc-700 text-zinc-300'}`}>
              {opt === 'age' ? '나이' : opt === 'height' ? '키' : '몸무게'}
            </button>
          ))}
        </div>
      </div>

      {/* ── 메인 영역: 좌측 그리드 + 우측 정보 ── */}
      <div className="flex flex-1 overflow-hidden">

        {/* 좌측 — 3×4 그리드 */}
        <div className="grid w-[58%] shrink-0 grid-cols-3 grid-rows-4 gap-0.5 bg-zinc-800 p-0.5">
          {sortedCharacters.map(c => {
            const dead      = !c.isAlive;
            const disabled  = disabledIds.includes(c.id);
            const selected  = c.id === selectedCharacterId;
            const highlight = matchesCondition(c) && currentCondition?.type !== 'random';
            return (
              <button
                key={c.id}
                onClick={() => !dead && !disabled && onSelectCharacter(c.id)}
                disabled={dead || disabled}
                className={`relative h-full w-full overflow-hidden ${
                  selected  ? 'ring-2 ring-inset ring-red-500' :
                  dead      ? 'opacity-40' :
                  highlight ? 'ring-1 ring-inset ring-yellow-400' : ''
                }`}
              >
                <Image
                  src={c.imageUrl} alt={c.job} fill
                  sizes="20vw"
                  className={`object-cover object-top ${dead ? 'grayscale' : ''}`}
                />
                {/* 직업 레이블 */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent pb-0.5 pt-2">
                  <p className="truncate text-center text-[8px] font-medium leading-tight text-white">
                    {c.job}
                  </p>
                </div>
                {/* 사망 오버레이 */}
                {dead && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <span className="text-xs font-bold text-red-500">희생</span>
                  </div>
                )}
                {/* 선택 뱃지 */}
                {selected && (
                  <div className="absolute right-0.5 top-0.5 rounded-full bg-red-500 p-0.5">
                    <svg className="h-2.5 w-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* 우측 — 캐릭터 정보 */}
        <div className="flex flex-1 flex-col overflow-hidden bg-zinc-900/95">
          {selectedCharacter ? (
            <>
              {/* 일러스트 */}
              <div className="relative w-full" style={{ height: '52%' }}>
                <Image
                  src={selectedCharacter.imageUrl}
                  alt={selectedCharacter.job}
                  fill
                  sizes="42vw"
                  className={`object-cover object-top ${!selectedCharacter.isAlive ? 'grayscale' : ''}`}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-900 to-transparent pb-1 pt-4">
                  <p className="text-center text-sm font-bold text-white"
                    style={{ fontFamily: "'NeoDGM', monospace" }}>
                    {selectedCharacter.job}
                  </p>
                </div>
              </div>

              {/* 스탯 */}
              <div className="flex-1 overflow-y-auto px-2 py-2"
                style={{ fontFamily: "'NeoDGM', monospace" }}>
                <div className="space-y-1 text-xs">
                  {[
                    { label: '성별', value: selectedCharacter.gender === 'male' ? '남성' : '여성' },
                    { label: '나이', value: `${selectedCharacter.age}세` },
                    { label: '키',   value: `${selectedCharacter.height}cm` },
                    { label: '몸무게', value: `${selectedCharacter.weight}kg` },
                  ].map(row => (
                    <div key={row.label} className="flex justify-between rounded bg-zinc-800/80 px-2 py-1.5">
                      <span className="text-zinc-400">{row.label}</span>
                      <span className="font-medium text-white">{row.value}</span>
                    </div>
                  ))}
                  {selectedCharacter.specialTrait && (
                    <div className="flex justify-between rounded bg-yellow-900/50 px-2 py-1.5">
                      <span className="text-yellow-400">특수</span>
                      <span className="text-yellow-200">{selectedCharacter.specialTrait}</span>
                    </div>
                  )}
                </div>

                {/* 선택 확정 버튼 */}
                <button
                  onClick={onConfirm}
                  disabled={!selectedCharacter.isAlive}
                  className="mt-3 w-full rounded-lg bg-red-700 py-3 text-sm font-bold text-white transition-all active:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  선택 확정
                </button>
              </div>
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 px-4 text-center">
              <p className="text-sm text-zinc-500"
                style={{ fontFamily: "'NeoDGM', monospace" }}>
                캐릭터를<br/>선택하세요
              </p>
              {currentCondition && currentCondition.type !== 'random' && (
                <div className="mt-2 rounded bg-yellow-900/40 px-2 py-1.5">
                  <p className="text-[10px] text-yellow-300">
                    노란 테두리 = 조건 일치
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
