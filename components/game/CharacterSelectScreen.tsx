'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { Character } from '@/types/game';
import { BACKGROUND_IMAGES } from '@/lib/game-data';

type SortOption = 'age' | 'height' | 'weight';

interface CharacterSelectScreenProps {
  characters: Character[];
  selectedCharacterId: number | null;
  onSelectCharacter: (id: number) => void;
  onConfirm: () => void;
  onBack: () => void;
  currentCondition?: { type: string; value?: number | string | string[] } | null;
  disabledIds?: number[];
}

export function CharacterSelectScreen({
  characters,
  selectedCharacterId,
  onSelectCharacter,
  onConfirm,
  onBack,
  currentCondition,
  disabledIds = [],
}: CharacterSelectScreenProps) {
  const [sortOption, setSortOption] = useState<SortOption>('age');
  const [hoveredCharacter, setHoveredCharacter] = useState<Character | null>(null);

  const selectedCharacter = useMemo(
    () => characters.find(c => c.id === selectedCharacterId) || null,
    [characters, selectedCharacterId]
  );

  const displayedCharacter = hoveredCharacter || selectedCharacter;

  const sortedCharacters = useMemo(() => {
    const sorted = [...characters];
    switch (sortOption) {
      case 'age':    sorted.sort((a, b) => b.age    - a.age);    break;
      case 'height': sorted.sort((a, b) => b.height - a.height); break;
      case 'weight': sorted.sort((a, b) => b.weight - a.weight); break;
    }
    return sorted;
  }, [characters, sortOption]);

  const checkConditionMatch = (character: Character): boolean => {
    if (!currentCondition || currentCondition.type === 'random') return true;
    switch (currentCondition.type) {
      case 'weight_gte':   return character.weight >= (currentCondition.value as number);
      case 'weight_lte':   return character.weight <= (currentCondition.value as number);
      case 'height_gte':   return character.height >= (currentCondition.value as number);
      case 'height_lte':   return character.height <= (currentCondition.value as number);
      case 'age_lt':       return character.age    <  (currentCondition.value as number);
      case 'age_gte':      return character.age    >= (currentCondition.value as number);
      case 'job':          return character.job          === currentCondition.value;
      case 'trait':        return character.specialTrait === currentCondition.value;
      case 'trait_choice': return (currentCondition.value as string[]).includes(character.specialTrait || '');
      default:             return true;
    }
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* UI 프레임 배경 */}
      <div className="absolute inset-0">
        <Image src={BACKGROUND_IMAGES.uiFrame} alt="게임 UI" fill className="object-cover" priority />
      </div>

      {/* ── 정렬 버튼 ── */}
      <div
        className="absolute flex items-center justify-center gap-2"
        style={{ left: '6%', top: '8%', width: '35%', height: '6%' }}
      >
        <span className="text-[10px] text-zinc-400 sm:text-xs">정렬:</span>
        <div className="flex gap-1">
          {([{ value: 'age', label: '나이' }, { value: 'height', label: '키' }, { value: 'weight', label: '몸무게' }] as const).map(opt => (
            <button
              key={opt.value}
              onClick={() => setSortOption(opt.value)}
              className={`rounded px-2 py-0.5 text-[10px] transition-colors sm:text-xs ${
                sortOption === opt.value
                  ? 'bg-red-700 text-white'
                  : 'bg-zinc-700/70 text-zinc-300 hover:bg-zinc-600/70'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── 캐릭터 그리드 (3×4) ── */}
      {/*
          핵심 수정:
          · grid-rows-4  → 4행이 컨테이너 높이를 균등 분할
          · h-full       → 그리드가 지정 높이를 꽉 채움
          · 각 button: w-full h-full relative overflow-hidden
            → Next/Image fill 이 부모 크기에 정확히 맞춰짐
      */}
      <div
        className="absolute grid grid-cols-3 grid-rows-4 gap-x-2 gap-y-1"
        style={{ left: '5%', top: '17%', width: '34%', height: '74%' }}
      >
        {sortedCharacters.map(character => {
          const isDead            = !character.isAlive;
          const isDisabled        = disabledIds.includes(character.id);
          const isSelected        = character.id === selectedCharacterId;
          const matchesCondition  = checkConditionMatch(character);

          return (
            <button
              key={character.id}
              onClick={() => !isDead && !isDisabled && onSelectCharacter(character.id)}
              onMouseEnter={() => setHoveredCharacter(character)}
              onMouseLeave={() => setHoveredCharacter(null)}
              disabled={isDead || isDisabled}
              className={`relative w-full h-full overflow-hidden transition-all ${
                isSelected
                  ? 'ring-2 ring-red-500'
                  : isDead
                    ? 'opacity-40'
                    : matchesCondition && currentCondition?.type !== 'random'
                      ? 'ring-1 ring-yellow-500/70 hover:ring-yellow-400'
                      : 'hover:ring-1 hover:ring-zinc-400'
              }`}
            >
              {/* 캐릭터 이미지 — fill 이 button 크기에 맞춰 채워짐 */}
              <Image
                src={character.imageUrl}
                alt={character.job}
                fill
                sizes="(max-width:768px) 13vw, 13vw"
                className={`object-cover object-top ${isDead ? 'grayscale' : ''}`}
              />

              {/* 직업 레이블 */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-1 pointer-events-none">
                <p className="truncate text-center text-[9px] font-medium text-white sm:text-[11px]">
                  {character.job}
                </p>
              </div>

              {/* 사망 오버레이 */}
              {isDead && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 pointer-events-none">
                  <span className="text-sm font-bold text-red-500">희생</span>
                </div>
              )}

              {/* 선택 체크 뱃지 */}
              {isSelected && (
                <div className="absolute right-0.5 top-0.5 rounded-full bg-red-500 p-0.5 pointer-events-none">
                  <svg className="h-2 w-2 text-white sm:h-3 sm:w-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}

              {/* 조건 일치 강조 테두리 */}
              {matchesCondition && currentCondition?.type !== 'random' && !isDead && !isSelected && (
                <div className="absolute inset-0 border-2 border-yellow-400/60 pointer-events-none" />
              )}
            </button>
          );
        })}
      </div>

      {/* ── 우측: 선택된 캐릭터 직업명 ── */}
      <div
        className="absolute flex items-center justify-center"
        style={{ left: '41%', top: '7%', width: '54.5%', height: '20.5%' }}
      >
        <h2 className="text-xl font-bold text-black sm:text-2xl md:text-3xl">
          {displayedCharacter ? displayedCharacter.job : '캐릭터 선택'}
        </h2>
      </div>

      {/* ── 우측: 캐릭터 일러스트 ── */}
      <div
        className="absolute overflow-hidden"
        style={{ left: '41.5%', top: '32%', width: '28.5%', height: '58%' }}
      >
        {displayedCharacter ? (
          <Image
            src={displayedCharacter.imageUrl}
            alt={displayedCharacter.job}
            fill
            sizes="30vw"
            className={`object-cover object-top ${!displayedCharacter.isAlive ? 'grayscale' : ''}`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-zinc-500">
            캐릭터를 선택하세요
          </div>
        )}
      </div>

      {/* ── 우측: 캐릭터 스탯 패널 ── */}
      <div
        className="absolute flex flex-col justify-center overflow-hidden p-2"
        style={{ left: '75%', top: '30%', width: '20%', height: '45%' }}
      >
        {displayedCharacter ? (
          <>
            <div className="space-y-1 text-xs sm:text-sm">
              {[
                { label: '성별',     value: displayedCharacter.gender === 'male' ? '남성' : '여성' },
                { label: '나이',     value: `${displayedCharacter.age}세` },
                { label: '키 (H)',   value: `${displayedCharacter.height}cm` },
                { label: '몸무게(W)',value: `${displayedCharacter.weight}kg` },
              ].map(row => (
                <div key={row.label} className="flex justify-between rounded bg-zinc-800/60 px-2 py-1">
                  <span className="text-zinc-400">{row.label}</span>
                  <span className="text-white">{row.value}</span>
                </div>
              ))}
              {displayedCharacter.specialTrait && (
                <div className="flex justify-between rounded bg-yellow-900/40 px-2 py-1">
                  <span className="text-yellow-400">특수</span>
                  <span className="text-yellow-200">{displayedCharacter.specialTrait}</span>
                </div>
              )}
            </div>
            {!displayedCharacter.isAlive && (
              <div className="mt-2 rounded bg-red-900/50 py-1 text-center">
                <span className="text-xs font-bold text-red-400">희생됨</span>
              </div>
            )}
          </>
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-zinc-500">
            캐릭터를 선택하세요
          </div>
        )}
      </div>

      {/* ── 하단 확정 / 돌아가기 버튼 ── */}
      <div
        className="absolute flex flex-col gap-[3%]"
        style={{ left: '76%', top: '80%', width: '15%', height: '9%' }}
      >
        <button
          onClick={onConfirm}
          disabled={!selectedCharacterId || !characters.find(c => c.id === selectedCharacterId)?.isAlive}
          className="flex-1 bg-red-700/90 text-[10px] font-bold text-white transition-all hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50 sm:text-xs"
        >
          선택 확정
        </button>
        <button
          onClick={onBack}
          className="flex-1 bg-zinc-700/80 text-[10px] font-medium text-white transition-all hover:bg-zinc-600/80 sm:text-xs"
        >
          돌아가기
        </button>
      </div>
    </div>
  );
}
