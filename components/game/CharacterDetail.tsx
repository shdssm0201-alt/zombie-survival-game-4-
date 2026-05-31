'use client';

import Image from 'next/image';
import { Character } from '@/types/game';

interface CharacterDetailProps {
  character: Character | null;
}

export function CharacterDetail({ character }: CharacterDetailProps) {
  if (!character) {
    return (
      <div className="flex h-full items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900/80 p-4">
        <p className="text-center text-zinc-500">캐릭터를 선택하세요</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 rounded-lg border border-zinc-700 bg-zinc-900/80 p-4">
      {/* 캐릭터 이미지 */}
      <div className="relative mx-auto aspect-square w-32 overflow-hidden rounded-lg">
        <Image
          src={character.imageUrl}
          alt={character.job}
          fill
          className="object-cover object-top"
        />
        {!character.isAlive && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/70">
            <span className="text-3xl font-bold text-red-600">희생됨</span>
          </div>
        )}
      </div>
      
      {/* 캐릭터 정보 */}
      <div className="space-y-2">
        <div className="text-center">
          <h3 className="text-lg font-bold text-white">{character.job}</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="rounded bg-zinc-800 p-2">
            <span className="text-zinc-500">성별</span>
            <p className="font-medium text-white">
              {character.gender === 'male' ? '남성' : '여성'}
            </p>
          </div>
          <div className="rounded bg-zinc-800 p-2">
            <span className="text-zinc-500">나이</span>
            <p className="font-medium text-white">{character.age}세</p>
          </div>
          <div className="rounded bg-zinc-800 p-2">
            <span className="text-zinc-500">키</span>
            <p className="font-medium text-white">{character.height}cm</p>
          </div>
          <div className="rounded bg-zinc-800 p-2">
            <span className="text-zinc-500">몸무게</span>
            <p className="font-medium text-white">{character.weight}kg</p>
          </div>
        </div>
        
        {character.specialTrait && (
          <div className="rounded bg-amber-900/30 p-2 text-center">
            <span className="text-xs text-amber-400">특수 능력</span>
            <p className="font-bold text-amber-300">{character.specialTrait}</p>
          </div>
        )}
      </div>
    </div>
  );
}
