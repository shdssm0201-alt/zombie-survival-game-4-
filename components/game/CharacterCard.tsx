'use client';

import Image from 'next/image';
import { Character } from '@/types/game';
import { cn } from '@/lib/utils';

interface CharacterCardProps {
  character: Character;
  isSelected: boolean;
  isHighlighted: boolean;
  isValidTarget: boolean;
  onClick: () => void;
}

export function CharacterCard({
  character,
  isSelected,
  isHighlighted,
  isValidTarget,
  onClick,
}: CharacterCardProps) {
  const isAlive = character.isAlive;

  return (
    <button
      onClick={onClick}
      disabled={!isAlive}
      className={cn(
        'relative aspect-square w-full overflow-hidden rounded-lg border-2 transition-all duration-200',
        isAlive ? 'cursor-pointer hover:scale-105' : 'cursor-not-allowed',
        isSelected && isAlive && 'ring-4 ring-red-500 ring-offset-2 ring-offset-zinc-900',
        isHighlighted && isAlive && 'ring-4 ring-yellow-500 ring-offset-2 ring-offset-zinc-900',
        isValidTarget && isAlive ? 'border-green-500/70' : 'border-zinc-600/50',
        !isAlive && 'opacity-40 grayscale'
      )}
    >
      {/* 캐릭터 이미지 */}
      <div className="relative h-full w-full bg-zinc-800">
        <Image
          src={character.imageUrl}
          alt={character.job}
          fill
          className="object-cover object-top"
        />
        
        {/* 죽음 표시 */}
        {!isAlive && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60">
            <span className="text-4xl font-bold text-red-600">X</span>
          </div>
        )}
        
        {/* 선택됨 표시 */}
        {isSelected && isAlive && (
          <div className="absolute inset-0 animate-pulse bg-red-500/20" />
        )}
      </div>
      
      {/* 캐릭터 정보 오버레이 */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-2">
        <p className="truncate text-xs font-bold text-white">{character.job}</p>
      </div>
      
      {/* 특수 능력 뱃지 */}
      {character.specialTrait && isAlive && (
        <div className="absolute right-1 top-1">
          <span className="rounded bg-amber-600/90 px-1.5 py-0.5 text-xs font-medium text-white">
            {character.specialTrait}
          </span>
        </div>
      )}
      
      {/* 캐릭터 번호 */}
      <div className="absolute left-1 top-1">
        <span className="rounded bg-black/70 px-1.5 py-0.5 text-xs font-bold text-white">
          {character.id}
        </span>
      </div>
    </button>
  );
}
